# deploy_church_site.ps1

param (
    [Parameter(Mandatory=$true)]
    [string]$DomainName
)

$VPS_IP = "163.245.208.210"
$VPS_USER = "root"
$REMOTE_DIR = "/var/www/the-way-of-peace"
$NGINX_CONF_PATH = "/etc/nginx/sites-available/the-way-of-peace"

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "   The Way of Peace Ministries - VPS Deployment Script" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Target Domain: $DomainName"
Write-Host "Target VPS:    $VPS_USER@$VPS_IP"
Write-Host ""
Write-Host "NOTE: You will be asked for the VPS password (Olu007077##) multiple times." -ForegroundColor Yellow
Write-Host ""

# 0. Build Project Locally
Write-Host "[0/5] Building project locally..." -ForegroundColor Green
cmd /c "npm install && npm run build"
if ($LASTEXITCODE -ne 0) { Write-Error "Build failed."; exit }

# 1. Create Directory on VPS
Write-Host "[1/5] Creating remote directory..." -ForegroundColor Green
ssh $VPS_USER@$VPS_IP "mkdir -p $REMOTE_DIR"
if ($LASTEXITCODE -ne 0) { Write-Error "Failed to create directory."; exit }

# 2. Upload Build Artifacts
Write-Host "[2/5] Uploading build files..." -ForegroundColor Green
# Using scp -r to upload the directory contents
scp -r dist/* "${VPS_USER}@${VPS_IP}:${REMOTE_DIR}/"
if ($LASTEXITCODE -ne 0) { Write-Error "Failed to upload files."; exit }

# 2.5 Install Nginx if missing
Write-Host "[2.5/5] Checking/Installing Nginx..." -ForegroundColor Green
ssh $VPS_USER@$VPS_IP "if ! command -v nginx &> /dev/null; then apt-get update -o DPkg::Lock::Timeout=300 && apt-get install -y nginx -o DPkg::Lock::Timeout=300; fi"
if ($LASTEXITCODE -ne 0) { Write-Error "Failed to install Nginx."; exit }

# 3. Create Nginx Configuration
Write-Host "[3/5] Configuring Nginx..." -ForegroundColor Green
$NginxConfig = @"
server {
    listen 80;
    server_name $DomainName www.$DomainName;

    root $REMOTE_DIR;
    index index.html;

    location / {
        try_files `$uri `$uri/ /index.html;
    }
}
"@

# We use a temporary local file to transfer the config content easily
$TempFile = [System.IO.Path]::GetTempFileName()
Set-Content -Path $TempFile -Value $NginxConfig
scp $TempFile "${VPS_USER}@${VPS_IP}:${NGINX_CONF_PATH}"
Remove-Item $TempFile

# Link and Start/Restart Nginx
ssh $VPS_USER@$VPS_IP "ln -sf $NGINX_CONF_PATH /etc/nginx/sites-enabled/ && nginx -t && systemctl restart nginx"
if ($LASTEXITCODE -ne 0) { Write-Error "Failed to configure Nginx."; exit }

# 4. Install Certbot (if needed) and Setup SSL
Write-Host "[4/5] Setting up SSL with Certbot..." -ForegroundColor Green
# Check if certbot is installed, install if not
ssh $VPS_USER@$VPS_IP "if ! command -v certbot &> /dev/null; then apt-get update -o DPkg::Lock::Timeout=300 && apt-get install -y certbot python3-certbot-nginx -o DPkg::Lock::Timeout=300; fi"

# Run Certbot
# We use --non-interactive to avoid prompts, but we need to supply an email. 
# We'll construct a generic admin email based on the domain.
$Email = "admin@$DomainName"

ssh $VPS_USER@$VPS_IP "certbot --nginx -d $DomainName -d www.$DomainName --non-interactive --agree-tos -m $Email --redirect"

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "SUCCESS! Deployment Complete." -ForegroundColor Cyan
    Write-Host "Your site should be live at: https://$DomainName" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Warning "SSL setup might have failed. Please check the output above."
    Write-Warning "You can try running 'ssh root@$VPS_IP certbot --nginx' manually."
}

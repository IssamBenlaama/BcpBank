# PowerShell script to copy source files from old project to new project

# Source and destination paths
$oldProjectPath = "C:\react app\Appstage"
$newProjectPath = "C:\ReactNativeApp\BcpBank"

# Create necessary directories if they don't exist
$directories = @(
    "src\contexts",
    "src\navigation",
    "src\screens",
    "src\types"
)

foreach ($dir in $directories) {
    $fullPath = Join-Path -Path $newProjectPath -ChildPath $dir
    if (-not (Test-Path -Path $fullPath)) {
        New-Item -ItemType Directory -Path $fullPath -Force | Out-Null
        Write-Host "Created directory: $fullPath"
    }
}

# Copy source files
$filesToCopy = @(
    "App.tsx",
    "babel.config.js",
    "metro.config.js"
)

foreach ($file in $filesToCopy) {
    $source = Join-Path -Path $oldProjectPath -ChildPath $file
    $destination = Join-Path -Path $newProjectPath -ChildPath $file
    
    if (Test-Path -Path $source) {
        Copy-Item -Path $source -Destination $destination -Force
        Write-Host "Copied: $file"
    } else {
        Write-Host "Source file not found: $source"
    }
}

# Copy src directory contents
$srcPath = Join-Path -Path $oldProjectPath -ChildPath "src"
if (Test-Path -Path $srcPath) {
    $srcItems = Get-ChildItem -Path $srcPath -Recurse -Force
    
    foreach ($item in $srcItems) {
        $relativePath = $item.FullName.Substring($oldProjectPath.Length + 1)
        $destinationPath = Join-Path -Path $newProjectPath -ChildPath $relativePath
        
        if ($item.PSIsContainer) {
            if (-not (Test-Path -Path $destinationPath)) {
                New-Item -ItemType Directory -Path $destinationPath -Force | Out-Null
            }
        } else {
            Copy-Item -Path $item.FullName -Destination $destinationPath -Force
            Write-Host "Copied: $relativePath"
        }
    }
}

Write-Host "Migration completed successfully!"

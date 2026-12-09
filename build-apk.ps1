
param([string]$Output)
$ErrorActionPreference = 'Stop'
if (!$Output) { $Output = Join-Path $PSScriptRoot 'LogicaEdu.apk' }
$Output = [IO.Path]::GetFullPath($Output)
$sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
$buildTools = Join-Path $sdk 'build-tools\36.0.0'
$sdkJar = Join-Path $sdk 'platforms\android-36\android.jar'
$build = Join-Path $PSScriptRoot 'build'
$classes = Join-Path $build 'classes'
$dex = Join-Path $build 'dex'
$unaligned = Join-Path $build 'linked.apk'
$aligned = Join-Path $build 'aligned.apk'
$keystore = Join-Path $build 'logicaedu-test.jks'
New-Item -ItemType Directory -Force $build,$classes,$dex,(Split-Path -Parent $Output) | Out-Null
$androidJar = Join-Path $build 'android.jar'
if (!(Test-Path -LiteralPath $androidJar)) { Copy-Item -LiteralPath $sdkJar -Destination $androidJar }
function Run-Tool([string]$Program,[string[]]$Arguments) {
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program failed with exit code $LASTEXITCODE" }
}
Run-Tool (Join-Path $buildTools 'aapt2.exe') @('compile','--dir',(Join-Path $PSScriptRoot 'res'),'-o',(Join-Path $build 'compiled.zip'))
Run-Tool (Join-Path $buildTools 'aapt2.exe') @('link','-o',$unaligned,'-I',$androidJar,'--manifest',(Join-Path $PSScriptRoot 'AndroidManifest.xml'),'-A',(Join-Path $PSScriptRoot 'assets'),'-0','wav',(Join-Path $build 'compiled.zip'))
$javaSources = @(Get-ChildItem -File -LiteralPath (Join-Path $PSScriptRoot 'src') -Filter '*.java' | Select-Object -ExpandProperty FullName)
Run-Tool 'javac.exe' (@('--release','8','-Xlint:-options','-encoding','UTF-8','-classpath',$androidJar,'-d',$classes) + $javaSources)
$classFiles = @(Get-ChildItem -File -Recurse -LiteralPath $classes -Filter '*.class' | Select-Object -ExpandProperty FullName)
Run-Tool (Join-Path $buildTools 'd8.bat') (@('--lib',$androidJar,'--min-api','26','--output',$dex) + $classFiles)
Run-Tool 'jar.exe' @('uf',$unaligned,'-C',$dex,'classes.dex')
Run-Tool (Join-Path $buildTools 'zipalign.exe') @('-f','4',$unaligned,$aligned)
if (!(Test-Path -LiteralPath $keystore)) {
    Run-Tool 'keytool.exe' @('-genkeypair','-keystore',$keystore,'-storetype','PKCS12','-storepass','android','-keypass','android','-alias','logicaedu','-keyalg','RSA','-keysize','2048','-validity','10000','-dname','CN=LogicaEdu Android, O=LogicaEdu, C=BR')
}
Run-Tool (Join-Path $buildTools 'apksigner.bat') @('sign','--ks',$keystore,'--ks-key-alias','logicaedu','--v4-signing-enabled','false','--ks-pass','pass:android','--key-pass','pass:android','--out',$Output,$aligned)
Run-Tool (Join-Path $buildTools 'apksigner.bat') @('verify','--verbose',$Output)
Run-Tool (Join-Path $buildTools 'zipalign.exe') @('-c','4',$Output)
Get-Item -LiteralPath $Output | Select-Object FullName,Length




param(
  [Parameter(Mandatory = $true)]
  [string]$MongoUri,
  [string]$DatabaseName = "hush_haven"
)

$ErrorActionPreference = "Stop"
$env:MONGO_URI = $MongoUri
$env:MONGO_DB_NAME = $DatabaseName
$env:JWT_ACCESS_SECRET = "local-seed-access-secret-change-in-production"
$env:JWT_REFRESH_SECRET = "local-seed-refresh-secret-change-in-production"

& "C:\Program Files\nodejs\npm.cmd" run seed --workspace apps/api

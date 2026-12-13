param(
    [switch]$Draft,
    [string]$DemoLink,
    [string]$SkillDemoLink,
    [int[]]$Scores,
    [string]$DraftNote
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$private = Join-Path $root 'submission/private'
$submission = Join-Path $root 'submission'
$stage = Join-Path $root ('.runtime/submission-' + [guid]::NewGuid().ToString('N'))
$maximum = @(25, 25, 25, 15, 10)

$includeAssessment = -not $Draft -or $DemoLink -or $Scores
if ($includeAssessment) {
    if ($DemoLink -notmatch '^https://(?:www\.)?(?:youtu\.be/[\w-]{11}|youtube\.com/watch\?v=[\w-]{11})(?:[?&].*)?$') {
        throw 'Provide the real unlisted YouTube URL with -DemoLink.'
    }
    if ($Scores.Count -ne $maximum.Count) {
        throw 'Provide five integers in order with -Scores A,B,C,Demo,Skill.'
    }
    for ($i = 0; $i -lt $maximum.Count; $i++) {
        if ($Scores[$i] -lt 0 -or $Scores[$i] -gt $maximum[$i]) {
            throw "Self-assessment criterion $($i+1) must be between 0 and $($maximum[$i])."
        }
    }
}
$suffix = if ($Draft) { 'DRAFT' } else { '{0:D3}' -f (($Scores | Measure-Object -Sum).Sum -as [int]) }

New-Item -Path $stage -ItemType Directory -Force | Out-Null
$archive = "$stage.tar"
git -C $root archive --format=tar --output=$archive HEAD
if ($LASTEXITCODE) { throw 'Unable to export the tracked files.' }
tar.exe -xf $archive -C $stage
if ($LASTEXITCODE) { throw 'Unable to extract the tracked files.' }
Remove-Item -LiteralPath $archive

$appendix = Join-Path $stage 'appendix'
New-Item -Path $appendix -ItemType Directory | Out-Null
foreach ($file in @('AI_Audit.md','AI_Audit.pdf','AI_Critique.md','AI_Critique.pdf','Student_Review.md')) {
    Copy-Item -LiteralPath (Join-Path $private $file) -Destination $appendix
}
git -C $root log --format='%h %as %s' --name-only | Set-Content -LiteralPath (Join-Path $stage 'Git_Commit_Log.txt') -Encoding utf8
if ($LASTEXITCODE) { throw 'Unable to export the Git commit log.' }

$readmePath = Join-Path $stage 'README.md'
$readme = Get-Content -LiteralPath $readmePath -Raw -Encoding utf8
if ($includeAssessment) {
    $placeholders = @('Task 1 · Feature A', 'Task 1 · Feature B', 'Task 1 · Feature C', 'Task 2 · Demo video', 'Agent Skill')
    for ($i = 0; $i -lt $placeholders.Count; $i++) {
        $label = [regex]::Escape($placeholders[$i])
        $readme = $readme -replace "(?m)^\| $label \| $($maximum[$i]) \| [^|]+\|\r?$", "| $($placeholders[$i]) | $($maximum[$i]) | $($Scores[$i]) |"
    }
    $total = ($Scores | Measure-Object -Sum).Sum
    $readme = $readme.Replace('**Chờ sinh viên tự chấm**', "**$total**")
    $readme = $readme.Replace('Chờ URL có phần thuyết minh của sinh viên.', "[Xem video]($DemoLink).")
    if ($SkillDemoLink) { $readme += "`n[Video Agent Skill]($SkillDemoLink)`n" }
}
if ($Draft -and $DraftNote) {
    $readme = $readme -replace '(?m)^(# [^\r\n]+)', "`$1`n`n> **Bản nháp.** $DraftNote"
}
$readme += "`n[AI Audit (PDF)](appendix/AI_Audit.pdf) · [AI Critique (PDF)](appendix/AI_Critique.pdf) · [Phiếu tự rà soát](appendix/Student_Review.md) · [Git commit log](Git_Commit_Log.txt)`n"
Set-Content -LiteralPath $readmePath -Value $readme -Encoding utf8

$zip = Join-Path $submission "23120231_HW04_AI_Automation_$suffix.zip"
Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip -CompressionLevel Optimal -Force
Write-Output $zip

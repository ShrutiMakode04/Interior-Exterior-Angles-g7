$apiKey = "sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a"
$voiceId = "Xb7hH8MSUJpSbSDYk0k2"
$modelId = "eleven_multilingual_v2"
$outDir = "public\audio"

if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir | Out-Null
}

$scripts = [ordered]@{
    "welcome_intro" = "Welcome to Interior and Exterior Angles! I'm so excited to take you on this journey. In this module, you'll join John, Mike, and Sarah as they discover the hidden mathematics of angles hiding inside and outside every shape. Get ready to wonder, explore, simulate, and practice. Let's begin!"
    "wonder_main" = "Here is a mystery! John was hiking through a city full of triangular buildings and hexagonal honeycombs, and he noticed - angles are literally everywhere! He started wondering: do all triangles' angles add up to the same number? And what happens to the angle that forms outside a shape? Can you guess what the three interior angles of any triangle always sum to? Take your time, then click to reveal the answer!"
    "story_slide_1" = "John was on a field trip through a city full of triangular, square, and hexagonal buildings. He started sketching every shape he saw - and noticed something incredible. Every corner of every shape had angles hiding inside and outside! John said: Angles are everywhere - in every corner, every shape!"
    "story_slide_2" = "Mike crawled inside a giant triangle drawn on the ground and measured each corner. He added up all three angles: sixty degrees, plus seventy degrees, plus fifty degrees - one hundred and eighty! He tried another triangle, same result! Mike discovered: interior angles of any triangle always sum to one hundred and eighty degrees!"
    "story_slide_3" = "Sarah stood outside a pentagon and extended one of its sides into a straight line. The angle formed between the extended line and the next side is the exterior angle! She measured all exterior angles and added them up - they always summed to three hundred and sixty degrees, no matter the polygon!"
    "story_slide_4" = "John, Mike, and Sarah tested every triangle they could find. Acute, obtuse, right triangles - big and small. Every single time, the angles summed to exactly one hundred and eighty degrees. They had proved one of geometry's greatest theorems!"
    "story_slide_5" = "Back at school, John discovered the master formula! The sum of interior angles equals n minus two, times one hundred and eighty degrees, where n is the number of sides. A hexagon has six sides, so four times one hundred and eighty equals seven hundred and twenty degrees! This formula works for any polygon!"
    "sim_station_1" = "Station one: Triangle Interior Angles. Drag the sliders to reshape the triangle. Notice that Angle A plus Angle B plus Angle C always equals one hundred and eighty degrees!"
    "sim_station_2" = "Station two: The Exterior Angle Theorem. The exterior angle equals the sum of the two remote interior angles. Drag the sliders to see this in action!"
    "sim_station_3" = "Station three: Polygon Angle Sum. Change the number of sides and watch the polygon transform. The formula is n minus two, times one hundred and eighty degrees."
    "sim_station_4" = "Station four: Exterior angles always equal three hundred and sixty degrees. No matter how many sides - three, six, or twelve - exterior angles always sum to three hundred and sixty!"
    "sim_station_5" = "Station five: Find the Missing Angle! Use the formula to work out the unknown angle. Solve at least two challenges to complete this station!"
    "practice_intro" = "Welcome to the Practice Arena! Pick any card and answer ten questions to earn up to three stars. Let's see what you've learned - good luck!"
    "correct" = "Very good!"
    "incorrect" = "Incorrect, try again!"
    "reflect_complete" = "Congratulations! You have completed the Interior and Exterior Angles module! You are now truly an Angles Expert. Amazing work!"
}

$headers = @{
    "xi-api-key" = $apiKey
    "Content-Type" = "application/json"
    "Accept" = "audio/mpeg"
}

foreach ($key in $scripts.Keys) {
    $outFile = Join-Path $outDir "$key.mp3"
    if (Test-Path $outFile) {
        Write-Host "Skipping $key (already exists)"
        continue
    }

    $text = $scripts[$key]
    $bodyObj = @{
        text = $text
        model_id = $modelId
        voice_settings = @{
            stability = 0.5
            similarity_boost = 0.8
        }
    }
    $bodyJson = $bodyObj | ConvertTo-Json -Depth 5

    Write-Host "Generating $key..."
    try {
        $response = Invoke-WebRequest -Uri "https://api.elevenlabs.io/v1/text-to-speech/$voiceId" -Method POST -Headers $headers -Body $bodyJson -UseBasicParsing
        [System.IO.File]::WriteAllBytes($outFile, $response.Content)
        Write-Host "  -> Saved $outFile"
    } catch {
        Write-Host "  -> Error: $_"
    }
}

Write-Host "Done."

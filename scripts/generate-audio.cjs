// Audio Generation Script — ElevenLabs Alice Voice (CommonJS + https)
// Run: node scripts/generate-audio.cjs

const https = require('https');
const fs   = require('fs');
const path = require('path');

const API_KEY  = 'sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL    = 'eleven_multilingual_v2';
const OUT_DIR  = path.join(__dirname, '../public/audio');

fs.mkdirSync(OUT_DIR, { recursive: true });

const TRACKS = [
  {
    file: 'welcome_intro',
    text: 'Welcome to Interior and Exterior Angles! I am so excited to take you on this journey. In this module, you will join John, Mike, and Sarah as they discover the hidden mathematics of angles hiding inside and outside every shape. Get ready to wonder, explore, simulate, and practice. Let us begin!',
  },
  {
    file: 'wonder_main',
    text: 'Here is a mystery! John was hiking through a city full of triangular buildings and hexagonal honeycombs, and he noticed angles are literally everywhere. He started wondering: Do all triangles angles add up to the same number? And what happens to the angle that forms outside a shape? Can you guess what the three interior angles of any triangle always sum to? Think of three corners of a triangle. Take your time, then click to reveal the answer!',
  },
  {
    file: 'story_slide_1',
    text: 'John was on a field trip through a city full of triangular, square, and hexagonal buildings. He started sketching every shape he saw, and noticed something incredible. Every corner of every shape had angles hiding inside and outside! John said: Angles are everywhere, in every corner, every shape!',
  },
  {
    file: 'story_slide_2',
    text: 'Mike crawled inside a giant triangle drawn on the ground and measured each corner with his protractor. He added up all three angles, sixty degrees, plus seventy degrees, plus fifty degrees, and got one hundred and eighty degrees! He tried another triangle. Same result! Mike said: Interior angles live inside the shape, and a triangle\'s angles always sum to one hundred and eighty degrees!',
  },
  {
    file: 'story_slide_3',
    text: 'Sarah stood outside a pentagon and extended one of its sides into a straight line. The angle formed between the extended line and the next side of the pentagon, that is the exterior angle! She measured all the exterior angles one by one and added them together. No matter what polygon she tried, they always summed to three hundred and sixty degrees! Sarah said: Exterior angles form outside, and they always sum to three hundred and sixty degrees!',
  },
  {
    file: 'story_slide_4',
    text: 'John, Mike, and Sarah tested every triangle they could find. Right triangles, obtuse triangles, tiny ones, huge ones. Every single time, the angles added up to one hundred and eighty degrees! They proved: the sum of interior angles of any triangle is always one hundred and eighty degrees. This is a proven mathematical theorem!',
  },
  {
    file: 'story_slide_5',
    text: 'Back at school, John discovered the master formula for any polygon. The sum of interior angles equals n minus two, times one hundred and eighty degrees, where n is the number of sides! A hexagon has six sides, so four times one hundred and eighty equals seven hundred and twenty degrees total! Now they could find the angle sum of any polygon instantly.',
  },
  {
    file: 'sim_station_1',
    text: 'Station one: Triangle Interior Angles. Drag the sliders to reshape the triangle and watch the three angles change in real time. Notice that no matter how you reshape it, Angle A plus Angle B plus Angle C always equals one hundred and eighty degrees!',
  },
  {
    file: 'sim_station_2',
    text: 'Station two: The Exterior Angle Theorem. Drag the sliders to adjust the two remote interior angles. Watch how the exterior angle automatically equals their sum.',
  },
  {
    file: 'sim_station_3',
    text: 'Station three: Polygon Angle Sum Formula. Change the number of sides using the slider and watch the polygon transform. The formula is n minus two, times one hundred and eighty degrees.',
  },
  {
    file: 'sim_station_4',
    text: 'Station four: Exterior Angles always equal three hundred and sixty degrees. No matter how many sides the polygon has, the exterior angles always add up to exactly three hundred and sixty degrees. Try it!',
  },
  {
    file: 'sim_station_5',
    text: 'Station five: Find the Missing Angle! Use the polygon angle sum formula to work out the unknown angle. Solve at least two challenges to complete this station!',
  },
  {
    file: 'practice_intro',
    text: 'Welcome to the Practice Arena! Pick any card and answer ten questions to earn up to three stars. Let us see what you have learned. Good luck!',
  },
  {
    file: 'correct',
    text: 'Very good!',
  },
  {
    file: 'incorrect',
    text: 'Incorrect, try again!',
  },
  {
    file: 'reflect_complete',
    text: 'Congratulations! You have completed the Interior and Exterior Angles module! You are now truly an Angles Expert. Amazing work!',
  },
];

function generateAudio(text) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text,
      model_id: MODEL,
      voice_settings: { stability: 0.50, similarity_boost: 0.80, style: 0.20, use_speaker_boost: true },
    });

    const options = {
      hostname: 'api.elevenlabs.io',
      path: `/v1/text-to-speech/${VOICE_ID}`,
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}: ${Buffer.concat(chunks).toString()}`));
        } else {
          resolve(Buffer.concat(chunks));
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function main() {
  console.log('🎙  ElevenLabs Audio Generator — Interior & Exterior Angles');
  console.log(`📁  Output : ${OUT_DIR}`);
  console.log(`🎤  Voice  : Alice (${VOICE_ID})`);
  console.log(`📚  Tracks : ${TRACKS.length}`);
  console.log('─'.repeat(58));

  let ok = 0, fail = 0;

  for (let i = 0; i < TRACKS.length; i++) {
    const track = TRACKS[i];
    const outPath = path.join(OUT_DIR, `${track.file}.mp3`);

    // Skip if already exists
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
      console.log(`[${i+1}/${TRACKS.length}] ⏭  Skip (exists): ${track.file}.mp3`);
      ok++; continue;
    }

    console.log(`[${i+1}/${TRACKS.length}] 🔄 Generating: ${track.file}.mp3`);
    let success = false;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const buf = await generateAudio(track.text);
        fs.writeFileSync(outPath, buf);
        const kb = (buf.length / 1024).toFixed(1);
        console.log(`           ✅ Saved ${track.file}.mp3 (${kb} KB)`);
        success = true;
        break;
      } catch (err) {
        console.log(`           ❌ Attempt ${attempt}: ${err.message}`);
        if (attempt < 3) { console.log('           ⏳ Retry in 2s...'); await delay(2000); }
      }
    }

    if (success) ok++; else fail++;
    if (i < TRACKS.length - 1) await delay(400); // rate-limit buffer
  }

  console.log('\n' + '─'.repeat(58));
  console.log(`✅ Success: ${ok}  |  ❌ Failed: ${fail}  |  Total: ${TRACKS.length}`);
  if (fail === 0) console.log('🎉 All audio files generated!');
  else console.log('⚠️  Re-run to retry failed files.');
}

main().catch(console.error);

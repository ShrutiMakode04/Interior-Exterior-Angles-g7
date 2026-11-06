// Audio Generation Script — ElevenLabs Alice Voice
// Run: node scripts/generate-audio.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY  = 'sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';  // Alice
const MODEL    = 'eleven_multilingual_v2';
const OUT_DIR  = path.join(__dirname, '../public/audio');

fs.mkdirSync(OUT_DIR, { recursive: true });

// ── All narration tracks ────────────────────────────────────────────────────
const TRACKS = [
  // Welcome / Intro
  {
    file: 'welcome_intro',
    text: `Welcome to Interior and Exterior Angles! I'm so excited to take you on this journey. In this module, you'll join John, Mike, and Sarah as they discover the hidden mathematics of angles hiding inside and outside every shape. Get ready to wonder, explore, simulate, and practice. Let's begin!`,
  },

  // Wonder phase
  {
    file: 'wonder_main',
    text: `Here is a mystery! John was hiking through a city full of triangular buildings and hexagonal honeycombs, and he noticed — angles are literally everywhere. He started wondering: Do all triangles' angles add up to the same number? And what happens to the angle that forms outside a shape? Can you guess what the three interior angles of any triangle always sum to? Here's a hint — think of three corners of a triangle. Take your time, then click to reveal the answer!`,
  },

  // Story slides (1–5)
  {
    file: 'story_slide_1',
    text: `John was on a field trip through a city full of triangular, square, and hexagonal buildings. He started sketching every shape he saw — and noticed something incredible. Every corner of every shape had angles hiding inside and outside! John said: Angles are everywhere — in every corner, every shape!`,
  },
  {
    file: 'story_slide_2',
    text: `Mike crawled inside a giant triangle drawn on the ground and measured each corner with his protractor. He added up all three angles — sixty degrees, plus seventy degrees, plus fifty degrees — and got one hundred and eighty degrees! He tried another triangle. Same result! Mike said: Interior angles live inside the shape — and a triangle's angles always sum to one hundred and eighty degrees!`,
  },
  {
    file: 'story_slide_3',
    text: `Sarah stood outside a pentagon and extended one of its sides into a straight line. The angle formed between the extended line and the next side of the pentagon — that is the exterior angle! She measured all the exterior angles one by one and added them together. No matter what polygon she tried, they always summed to three hundred and sixty degrees! Sarah said: Exterior angles form outside — and they always sum to three hundred and sixty degrees!`,
  },
  {
    file: 'story_slide_4',
    text: `John, Mike, and Sarah tested every triangle they could find — right triangles, obtuse triangles, tiny ones, huge ones. Sixty plus seventy plus fifty equals one hundred and eighty. Ninety plus forty-five plus forty-five equals one hundred and eighty. Every single time! They proved: the sum of interior angles of any triangle is always one hundred and eighty degrees. This is a proven mathematical theorem!`,
  },
  {
    file: 'story_slide_5',
    text: `Back at school, John discovered the master formula for any polygon. The sum of interior angles equals n minus two, times one hundred and eighty degrees — where n is the number of sides! A hexagon has six sides, so four times one hundred and eighty equals seven hundred and twenty degrees total! Now they could find the angle sum of any polygon instantly. John said: This formula unlocks every polygon's secret!`,
  },

  // Simulation station intros (played when station expands)
  {
    file: 'sim_station_1',
    text: `Station one: Triangle Interior Angles. Drag the sliders to reshape the triangle and watch the three angles change in real time. Notice that no matter how you reshape it, Angle A plus Angle B plus Angle C always equals one hundred and eighty degrees!`,
  },
  {
    file: 'sim_station_2',
    text: `Station two: The Exterior Angle Theorem. Drag the sliders to adjust the two remote interior angles. Watch how the exterior angle at the opposite vertex automatically equals their sum. Try different combinations!`,
  },
  {
    file: 'sim_station_3',
    text: `Station three: Polygon Angle Sum Formula. Change the number of sides using the slider and watch the polygon transform. The formula is: sum equals n minus two, times one hundred and eighty degrees. Can you spot the pattern as sides increase?`,
  },
  {
    file: 'sim_station_4',
    text: `Station four: Exterior Angles always equal three hundred and sixty degrees. No matter how many sides the polygon has — three sides, six sides, or even twelve sides — the exterior angles always add up to exactly three hundred and sixty degrees. Try it!`,
  },
  {
    file: 'sim_station_5',
    text: `Station five: Find the Missing Angle! Use the polygon angle sum formula to work out the unknown angle. You know the formula, you know the other angles — now put it all together and type your answer. Solve at least two challenges to complete this station!`,
  },

  // Practice phase
  {
    file: 'practice_intro',
    text: `Welcome to the Practice Arena! Pick any card and answer ten questions to earn up to three stars. The more you score, the more stars you collect. Let's see what you've learned — good luck!`,
  },

  // Feedback sounds
  {
    file: 'correct',
    text: `Very good!`,
  },
  {
    file: 'incorrect',
    text: `Incorrect, try again!`,
  },

  // Reflect / Completion
  {
    file: 'reflect_complete',
    text: `Congratulations! You have completed the Interior and Exterior Angles module! You have mastered interior angle sums, the exterior angle theorem, the polygon angle formula, and so much more. You are truly an Angles Expert now. Amazing work!`,
  },
];

// ── Generate function ────────────────────────────────────────────────────────
async function generate(track, index, total) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;
  console.log(`\n[${index + 1}/${total}] Generating: ${track.file}.mp3`);

  let attempts = 0;
  while (attempts < 3) {
    attempts++;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg',
        },
        body: JSON.stringify({
          text: track.text,
          model_id: MODEL,
          voice_settings: {
            stability: 0.50,
            similarity_boost: 0.80,
            style: 0.25,
            use_speaker_boost: true,
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }

      const buf = await res.arrayBuffer();
      const outPath = path.join(OUT_DIR, `${track.file}.mp3`);
      fs.writeFileSync(outPath, Buffer.from(buf));
      const kb = (buf.byteLength / 1024).toFixed(1);
      console.log(`  ✅ Saved: ${track.file}.mp3 (${kb} KB)`);
      return true;

    } catch (err) {
      console.error(`  ❌ Attempt ${attempts} failed: ${err.message}`);
      if (attempts < 3) {
        console.log(`  ⏳ Retrying in 3 seconds...`);
        await new Promise(r => setTimeout(r, 3000));
      }
    }
  }
  return false;
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('🎙  ElevenLabs Audio Generator — Interior & Exterior Angles');
  console.log(`📁  Output: ${OUT_DIR}`);
  console.log(`🎤  Voice: Alice (${VOICE_ID})`);
  console.log(`📚  Tracks: ${TRACKS.length}`);
  console.log('─'.repeat(60));

  let ok = 0, fail = 0;
  for (let i = 0; i < TRACKS.length; i++) {
    const success = await generate(TRACKS[i], i, TRACKS.length);
    if (success) ok++; else fail++;
    // Small delay between requests to respect rate limits
    if (i < TRACKS.length - 1) await new Promise(r => setTimeout(r, 500));
  }

  console.log('\n' + '─'.repeat(60));
  console.log(`✅  Success: ${ok}  |  ❌  Failed: ${fail}  |  Total: ${TRACKS.length}`);
  if (fail > 0) {
    console.log('⚠️   Some files failed. Re-run the script to retry failed ones.');
  } else {
    console.log('🎉  All audio files generated successfully!');
  }
}

main().catch(console.error);

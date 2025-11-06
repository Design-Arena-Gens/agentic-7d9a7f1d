import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { sceneInput, language } = await request.json();

    // Generate comprehensive VFX breakdown
    const breakdown = generateVFXBreakdown(sceneInput, language);

    return NextResponse.json(breakdown);
  } catch (error) {
    console.error('Error generating breakdown:', error);
    return NextResponse.json({ error: 'Failed to generate breakdown' }, { status: 500 });
  }
}

function generateVFXBreakdown(sceneDescription: string, language: string) {
  const isMarathi = language === 'marathi';

  // Parse scene for key elements
  const hasFireSmoke = /fire|smoke|explosion|flame|burning/i.test(sceneDescription);
  const hasWater = /water|rain|ocean|river|wet/i.test(sceneDescription);
  const hasMagic = /magic|mystical|portal|energy|spell/i.test(sceneDescription);
  const hasCharacter = /character|person|knight|dragon|creature/i.test(sceneDescription);
  const isNight = /night|dark|evening/i.test(sceneDescription);
  const isSunset = /sunset|dusk|golden hour/i.test(sceneDescription);
  const hasCameraMovement = /track|follow|chase|push|dolly|crane/i.test(sceneDescription);

  return {
    overview: isMarathi
      ? `${sceneDescription} साठी व्यापक VFX पाइपलाइन. सर्व प्रमुख VFX घटक समाविष्ट आहेत.`
      : `Comprehensive VFX pipeline for: ${sceneDescription}`,

    sceneLayout: {
      description: isMarathi
        ? 'सीन लेआउट आणि वातावरण सेटअप सर्व व्हिज्युअल एलिमेंट्स, प्रॉप्स आणि बॅकग्राउंड एलिमेंट्सच्या प्लेसमेंटचा समावेश करते.'
        : 'Scene layout and environment setup includes placement of all visual elements, props, and background elements.',
      parameters: {
        'Scene Scale': '1:1 Real World',
        'Units': 'Meters',
        'Coordinate System': 'Y-Up',
        'World Origin': 'Center of Scene',
      },
      software: ['Blender', 'Maya', 'Houdini', 'Unreal Engine 5'],
      steps: [
        isMarathi ? 'संदर्भ इमेज गोळा करा आणि मूड बोर्ड तयार करा' : 'Gather reference images and create mood board',
        isMarathi ? 'बेस जिओमेट्री आणि प्रॉप्स मॉडेल करा' : 'Model base geometry and props',
        isMarathi ? 'कॅमेरा आणि लाइटिंगसाठी सीन लेआउट करा' : 'Layout scene for camera and lighting',
        isMarathi ? 'एनवायर्नमेंट अॅसेट्स (झाडे, खडक इ.) जोडा' : 'Add environment assets (trees, rocks, etc.)',
        isMarathi ? 'कॉलिजन आणि सिम्युलेशन मेशेस सेट करा' : 'Set up collision and simulation meshes',
      ],
      tips: [
        isMarathi ? 'स्केल संदर्भासाठी नेहमी रिग्ड कॅरेक्टर ठेवा' : 'Always keep a rigged character for scale reference',
        isMarathi ? 'ऑप्टिमायझेशनसाठी LOD मॉडेल्स वापरा' : 'Use LOD models for optimization',
        isMarathi ? 'कॅमेरा अँगल व्ह्यू बाहेर जिओमेट्री कल करा' : 'Cull geometry outside camera angle view',
      ],
    },

    particleSimulation: {
      description: isMarathi
        ? 'पार्टिकल सिस्टीम्स आग, धूर, पाऊस, जादू आणि इतर डायनॅमिक इफेक्ट्स सिम्युलेट करतात.'
        : 'Particle systems simulate fire, smoke, rain, magic, and other dynamic effects.',
      parameters: {
        'Particle Count': hasFireSmoke || hasMagic ? '50,000 - 500,000' : '10,000 - 100,000',
        'Emission Rate': hasFireSmoke ? '5,000/sec' : hasMagic ? '3,000/sec' : '1,000/sec',
        'Particle Life': '2-5 seconds',
        'Turbulence': hasFireSmoke ? '0.8' : hasMagic ? '0.6' : '0.3',
        'Gravity': hasWater ? '-9.8 m/s²' : hasFireSmoke ? '-2.0 m/s²' : '0.0 m/s²',
        'Velocity': '1.0 - 8.0 m/s',
        'Size Variation': '0.5 - 2.0',
      },
      software: ['Houdini', 'EmberGen', 'FumeFX', 'Phoenix FD', 'Blender Mantaflow'],
      steps: [
        isMarathi ? 'एमिटर शेप आणि पोझिशन डिफाइन करा' : 'Define emitter shape and position',
        isMarathi ? 'बेस पार्टिकल सिस्टीम सेट करा' : 'Set up base particle system',
        isMarathi ? 'फोर्स फील्ड्स (विंड, टर्ब्युलन्स, व्हॉर्टेक्स) जोडा' : 'Add force fields (wind, turbulence, vortex)',
        isMarathi ? 'पार्टिकल मटेरियल आणि टेक्सचर अॅप्लाय करा' : 'Apply particle materials and textures',
        isMarathi ? 'कॅश सिम्युलेशन अंतिम रेंडरिंगसाठी' : 'Cache simulation for final rendering',
      ],
      tips: [
        isMarathi ? 'मोशन ब्लर साठी सब-स्टेप्स वाढवा' : 'Increase sub-steps for motion blur',
        isMarathi ? 'जलद प्रीव्ह्यूसाठी कमी रिझोल्यूशन वापरा' : 'Use lower resolution for quick previews',
        isMarathi ? 'रेंडर टाइम ऑप्टिमायझेशनसाठी VDB वॉल्यूम वापरा' : 'Use VDB volumes for render time optimization',
      ],
    },

    lighting: {
      description: isMarathi
        ? 'लाइटिंग सेटअप सीनचा मूड, अॅटमॉस्फीअर आणि डेप्थ डिफाइन करते.'
        : 'Lighting setup defines the mood, atmosphere, and depth of the scene.',
      parameters: {
        'HDRI Environment': isSunset ? 'Sunset Sky' : isNight ? 'Night Sky' : 'Daylight Clear',
        'Key Light Intensity': isSunset ? '800 lux' : isNight ? '200 lux' : '1500 lux',
        'Key Light Temperature': isSunset ? '3200K' : isNight ? '4500K' : '5600K',
        'Fill Light Ratio': '1:2',
        'Rim Light Intensity': '300 lux',
        'Shadow Softness': isNight ? '0.3' : isSunset ? '0.6' : '0.4',
        'Ambient Occlusion': 'Enabled, 0.8 distance',
        'Global Illumination': 'Enabled, 2 bounces',
      },
      software: ['Arnold', 'V-Ray', 'Cycles', 'Redshift', 'Octane'],
      steps: [
        isMarathi ? 'HDRI एनवायर्नमेंट लाइटिंग सेट करा' : 'Set up HDRI environment lighting',
        isMarathi ? 'की लाइट (मुख्य लाइट सोर्स) प्लेस करा' : 'Place key light (main light source)',
        isMarathi ? 'फिल लाइट शॅडो सॉफ्ट करण्यासाठी जोडा' : 'Add fill light to soften shadows',
        isMarathi ? 'डेप्थसाठी रिम/बॅक लाइट्स जोडा' : 'Add rim/back lights for depth',
        isMarathi ? 'प्रॅक्टिकल लाइट्स (टॉर्च, विंडो इ.) सेट करा' : 'Set up practical lights (torches, windows, etc.)',
        isMarathi ? 'व्हॉल्यूमेट्रिक लाइटिंग (गॉड रेज) जोडा' : 'Add volumetric lighting (god rays)',
      ],
      tips: [
        isMarathi ? 'ड्रॅमॅटिक कॉन्ट्रास्टसाठी 3-पॉइंट लाइटिंग वापरा' : 'Use 3-point lighting for dramatic contrast',
        isMarathi ? 'कलर थिअरी सीन मूड मॅच करण्यासाठी अॅप्लाय करा' : 'Apply color theory to match scene mood',
        isMarathi ? 'नॉइज कमी करण्यासाठी लाइट पोर्टल वापरा' : 'Use light portals to reduce noise',
      ],
    },

    camera: {
      description: isMarathi
        ? 'कॅमेरा सेटअप फ्रेमिंग, मूव्हमेंट आणि सिनेमॅटिक लूक निश्चित करते.'
        : 'Camera setup determines framing, movement, and cinematic look.',
      parameters: {
        'Focal Length': hasCameraMovement ? '24-70mm (zoom)' : '35mm',
        'Sensor Size': 'Full Frame (36x24mm)',
        'F-Stop': '2.8',
        'Shutter Speed': '1/48s (180° shutter)',
        'Frame Rate': '24 fps (cinematic)',
        'Resolution': '4K (3840x2160)',
        'Aspect Ratio': '2.39:1 (Anamorphic)',
        'Focus Distance': 'Variable with DOF',
        'Camera Movement': hasCameraMovement ? 'Dynamic tracking' : 'Static/slow push',
      },
      software: ['Cinema 4D', 'Maya', 'Unreal Engine', 'After Effects'],
      steps: [
        isMarathi ? 'कॅमेरा फोकल लेंथ आणि FOV सेट करा' : 'Set camera focal length and FOV',
        isMarathi ? 'फ्रेमिंगसाठी कॅमेरा पोझिशन करा' : 'Position camera for framing',
        isMarathi ? 'कॅमेरा मूव्हमेंट रिग करा (यदि आवश्यक)' : 'Rig camera movement (if needed)',
        isMarathi ? 'डेप्थ ऑफ फील्ड सेटिंग्ज अॅड्जस्ट करा' : 'Adjust depth of field settings',
        isMarathi ? 'मोशन ब्लर आणि शटर अँगल कॉन्फिगर करा' : 'Configure motion blur and shutter angle',
        isMarathi ? 'कॅमेरा अॅनिमेशन आणि टाइमिंग फाइन-ट्यून करा' : 'Fine-tune camera animation and timing',
      ],
      tips: [
        isMarathi ? 'सिनेमॅटिक लूकसाठी 180° शटर अँगल नियम वापरा' : 'Use 180° shutter angle rule for cinematic look',
        isMarathi ? 'स्मूद मोशनसाठी कॅमेरा ट्रॅकिंग मार्कर्स जोडा' : 'Add camera tracking markers for smooth motion',
        isMarathi ? 'ड्रॅमॅटिक इफेक्टसाठी डच अँगल्स वापरा' : 'Use Dutch angles for dramatic effect',
      ],
    },

    animation: {
      description: isMarathi
        ? 'कॅरेक्टर अॅनिमेशन आणि रिगिंग कॅरेक्टर मूव्हमेंट्स आणि डिफॉर्मेशन हँडल करते.'
        : 'Character animation and rigging handles character movements and deformations.',
      parameters: {
        'Rig Type': hasCharacter ? 'Full Body IK/FK' : 'N/A - No Characters',
        'Bone Count': hasCharacter ? '150-300 bones' : 'N/A',
        'Control Count': hasCharacter ? '80-120 controls' : 'N/A',
        'Skin Weight Method': 'Automatic with manual refinement',
        'Animation Style': hasCharacter ? 'Realistic with exaggeration' : 'Object animation only',
        'Frame Rate': '24 fps',
      },
      software: ['Maya', 'Blender', 'MotionBuilder', 'Mixamo', '3ds Max'],
      steps: hasCharacter
        ? [
            isMarathi ? 'कॅरेक्टर मॉडेल रिग करा' : 'Rig character model',
            isMarathi ? 'स्किन वेट पेंट आणि टेस्ट करा' : 'Paint and test skin weights',
            isMarathi ? 'फेशियल रिग सेट करा (यदि आवश्यक)' : 'Set up facial rig (if needed)',
            isMarathi ? 'की अॅनिमेशन पोज ब्लॉक करा' : 'Block key animation poses',
            isMarathi ? 'इन-बिटवीन फ्रेम्स अॅनिमेट करा' : 'Animate in-between frames',
            isMarathi ? 'सेकंडरी मोशन (हेअर, क्लॉथ) जोडा' : 'Add secondary motion (hair, cloth)',
          ]
        : [
            isMarathi ? 'ऑब्जेक्ट पिव्होट पॉइंट्स सेट करा' : 'Set object pivot points',
            isMarathi ? 'की फ्रेम अॅनिमेशन पथ सेट करा' : 'Set keyframe animation paths',
            isMarathi ? 'ईजिंग आणि टाइमिंग अॅड्जस्ट करा' : 'Adjust easing and timing',
          ],
      tips: hasCharacter
        ? [
            isMarathi ? 'रेफरन्ससाठी व्हिडिओ रेफरन्स वापरा' : 'Use video reference for realism',
            isMarathi ? 'कुंडलीच्या लय आधी प्लॅन करा' : 'Plan arcs and rhythms first',
            isMarathi ? 'एक्झॅजरेशनसाठी अँटिसिपेशन वापरा' : 'Use anticipation for exaggeration',
          ]
        : [
            isMarathi ? 'स्मूद मोशनसाठी ईज इन/आउट वापरा' : 'Use ease in/out for smooth motion',
            isMarathi ? 'ग्राफ एडिटरमध्ये अॅनिमेशन कर्व्ह चेक करा' : 'Check animation curves in graph editor',
          ],
    },

    compositing: {
      description: isMarathi
        ? 'कंपोझिटिंग सर्व रेंडर लेयर्स कंबाइन करते आणि कलर ग्रेडिंग अॅप्लाय करते.'
        : 'Compositing combines all render layers and applies color grading.',
      parameters: {
        'Color Space': 'ACES / Linear',
        'Bit Depth': '32-bit Float (EXR)',
        'Render Passes': 'Beauty, Diffuse, Specular, Reflection, Shadow, AO, Z-Depth, Normals',
        'LUT': isSunset ? 'Warm Cinematic' : isNight ? 'Cool Teal-Orange' : 'Neutral Film',
        'Vignette': '15% at edges',
        'Film Grain': 'Medium (ISO 800)',
        'Chromatic Aberration': '0.5%',
      },
      software: ['Nuke', 'After Effects', 'Fusion', 'DaVinci Resolve'],
      steps: [
        isMarathi ? 'सर्व रेंडर पास इम्पोर्ट करा' : 'Import all render passes',
        isMarathi ? 'बेस कंपोझिट सेट करा' : 'Set up base composite',
        isMarathi ? 'कलर करेक्शन आणि ग्रेडिंग अॅप्लाय करा' : 'Apply color correction and grading',
        isMarathi ? 'ग्लो, ब्लूम, लेन्स फ्लेअर जोडा' : 'Add glow, bloom, lens flares',
        isMarathi ? 'डेप्थ ऑफ फील्ड (यदि आवश्यक) अॅप्लाय करा' : 'Apply depth of field (if needed)',
        isMarathi ? 'फिल्म ग्रेन आणि विग्नेट जोडा' : 'Add film grain and vignette',
        isMarathi ? 'फायनल आउटपुट एक्स्पोर्ट करा' : 'Export final output',
      ],
      tips: [
        isMarathi ? 'नॉन-डिस्ट्रक्टिव्ह एडिटिंगसाठी अॅड्जस्टमेंट लेयर्स वापरा' : 'Use adjustment layers for non-destructive editing',
        isMarathi ? 'कलर कॉन्सिस्टेन्सीसाठी LUT वापरा' : 'Use LUTs for color consistency',
        isMarathi ? 'डायनॅमिक रेंजसाठी EXR फॉरमॅट वापरा' : 'Use EXR format for dynamic range',
      ],
    },

    rendering: {
      description: isMarathi
        ? 'रेंडरिंग सेटिंग्ज क्वालिटी, स्पीड आणि फायनल आउटपुट निश्चित करतात.'
        : 'Rendering settings determine quality, speed, and final output.',
      parameters: {
        'Render Engine': 'Arnold / Cycles / V-Ray',
        'Resolution': '4K (3840x2160)',
        'Frame Rate': '24 fps',
        'Samples': '512-1024 (production)',
        'Max Ray Depth': '8-12 bounces',
        'Denoiser': 'OptiX / OIDN',
        'Output Format': 'EXR (32-bit) for compositing',
        'Compression': 'ZIP (lossless)',
        'Color Space': 'ACES / Linear',
      },
      software: ['Arnold', 'V-Ray', 'Cycles', 'Redshift', 'RenderMan'],
      steps: [
        isMarathi ? 'रेंडर सेटिंग्ज कॉन्फिगर करा' : 'Configure render settings',
        isMarathi ? 'टेस्ट रेंडर (128 सॅम्पल्स) करा' : 'Do test render (128 samples)',
        isMarathi ? 'लाइटिंग आणि मटेरियल्स ऑप्टिमायझ करा' : 'Optimize lighting and materials',
        isMarathi ? 'रेंडर पास आणि AOV सेट करा' : 'Set up render passes and AOVs',
        isMarathi ? 'रेंडर फार्म सेट करा (यदि आवश्यक)' : 'Set up render farm (if needed)',
        isMarathi ? 'फायनल फुल-रिझोल्यूशन रेंडर करा' : 'Render final full-resolution',
        isMarathi ? 'रेंडर आउटपुट व्हेरिफाय करा' : 'Verify render output',
      ],
      tips: [
        isMarathi ? 'नॉइज कमी करण्यासाठी डिनॉइझर वापरा' : 'Use denoiser to reduce noise',
        isMarathi ? 'रेंडर टाइम वाचवण्यासाठी AOV सिलेक्टिव्ह रेंडर करा' : 'Render AOVs selectively to save render time',
        isMarathi ? 'फास्ट इटरेशनसाठी GPU रेंडरिंग वापरा' : 'Use GPU rendering for fast iterations',
        isMarathi ? 'फायनल रेंडर आधी सीन ऑप्टिमायझ करा' : 'Optimize scene before final render',
      ],
    },
  };
}

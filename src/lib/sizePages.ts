// Landing pages for exact file-size searches ("resize image to 20kb", "compress pdf to 200kb").
// Each page opens the real tool with the target size already selected and adds guidance
// that is specific to that size. Keep this list short: only add a size when people search
// for it and the page can say something different from the others.

export type SizePageKind = 'image' | 'pdf' | 'jpgpdf'

export interface SizePage {
  slug: string
  kind: SizePageKind
  targetKb: number
  /** Short label used in headings and links, e.g. "20 KB" */
  label: string
  title: string
  metaDescription: string
  h1: string
  intro: string
  /** Size-specific guidance shown under the tool */
  guideTitle: string
  guide: string[]
  steps: string[]
  faqs: { q: string; a: string }[]
  keywords: string[]
}

const IMAGE_STEPS = (label: string) => [
  'Select one JPG, PNG or WebP image up to 50 MB.',
  `Keep the target at ${label}, or change it if your form asks for a different limit.`,
  'Click Compress, check the final size and dimensions, then download the image.',
]

const PDF_STEPS = (label: string) => [
  'Select one PDF up to 50 MB. Keep a copy of the original.',
  `Target size is already set to ${label}. Click Compress PDF.`,
  'Check the reported size, open the download to confirm small text is readable, then upload it.',
]

const PAGES: SizePage[] = [
  {
    slug: 'resize-image-to-20kb',
    kind: 'image',
    targetKb: 20,
    label: '20 KB',
    title: 'Resize Image to 20KB Online Free (JPG, PNG)',
    metaDescription: 'Resize or compress a photo to under 20 KB for online application forms. The 20 KB target is preselected. Free, runs in your browser.',
    h1: 'Resize Image to 20 KB',
    intro: 'Make a photo or scan smaller than 20 KB for an online form. The target is already set to 20 KB, so you only need to choose your image.',
    guideTitle: 'Getting a clear image under 20 KB',
    guide: [
      '20 KB is a very small limit, so the tool first lowers JPEG quality and then reduces the pixel dimensions if quality alone is not enough. The final width and height are shown with the result.',
      'Start from the original photo, not a screenshot or an image that was already compressed. Each round of JPEG compression adds blur, and a fresh start gives the encoder more to work with.',
      'Crop away empty background before you compress. Fewer pixels of wall or sky leaves more of the 20 KB for the face or text that the form checker needs to see.',
      'Many forms also set a minimum size and fixed pixel dimensions. Read the form instructions, and if it asks for exact dimensions, resize to those first, then compress to 20 KB.',
    ],
    steps: IMAGE_STEPS('20 KB'),
    faqs: [
      { q: 'How do I resize an image to 20 KB?', a: 'Open this page, select your image and click Compress. The 20 KB target is already selected. The tool finds the highest JPEG quality that stays under 20 KB and reduces dimensions only if it has to.' },
      { q: 'Is "resize to 20 KB" the same as compressing?', a: 'Yes. Forms that say "resize to 20 KB" mean the file size in kilobytes, not the width and height in pixels. This tool reduces the file size and tells you if it also had to make the image smaller.' },
      { q: 'My form needs between 10 KB and 20 KB. Will this work?', a: 'Usually. Check the final size shown after compression. If it falls below the minimum, enter a slightly higher target such as 19 KB and try again.' },
      { q: 'Can I keep a PNG under 20 KB?', a: 'PNG cannot be tuned with a quality setting, so to reach 20 KB the tool saves a JPG (white background) or WebP (keeps transparency). Choose the format your form accepts.' },
    ],
    keywords: ['resize image to 20kb', 'compress image to 20kb', 'photo resize 20kb', 'reduce image size to 20kb', 'jpg to 20kb'],
  },
  {
    slug: 'compress-image-to-50kb',
    kind: 'image',
    targetKb: 50,
    label: '50 KB',
    title: 'Compress Image to 50KB Online Free (JPG, PNG)',
    metaDescription: 'Compress a JPG, PNG or WebP to under 50 KB with the target preselected. See the final size before you download. Free and private, in your browser.',
    h1: 'Compress Image to 50 KB',
    intro: 'Shrink a photo to under 50 KB for an application form, a profile upload or an email. The 50 KB target is already selected.',
    guideTitle: 'What fits in 50 KB',
    guide: [
      'At 50 KB a typical passport-style head-and-shoulders photo usually keeps its detail at a few hundred pixels wide. A full phone photo with lots of fine texture may need to be scaled down to fit, and the tool tells you when that happens.',
      'Photos with plain backgrounds compress far better than busy scenes. If you control the shot, stand in front of a light, even wall.',
      'If the form also asks for a minimum size such as 20 KB, check the result. A simple image can end up well under 50 KB.',
    ],
    steps: IMAGE_STEPS('50 KB'),
    faqs: [
      { q: 'How do I compress a photo to 50 KB?', a: 'Choose your image on this page and click Compress. The target is set to 50 KB, and the tool returns the highest-quality JPG it can make under that limit.' },
      { q: 'Can I compress a JPEG to 50 KB without making it smaller in pixels?', a: 'Often yes for portraits and documents. Very large or detailed photos may also need fewer pixels. The result shows the final dimensions so you can decide.' },
      { q: 'How do I resize an image to 50 KB for a government form?', a: 'Use this page with the original photo, then compare the final size and dimensions with what the form asks for. If it asks for exact pixel dimensions, resize to those first.' },
    ],
    keywords: ['compress image to 50kb', 'resize image to 50kb', 'compress jpeg to 50kb', 'photo resize 50kb', 'reduce image size to 50kb'],
  },
  {
    slug: 'compress-image-to-100kb',
    kind: 'image',
    targetKb: 100,
    label: '100 KB',
    title: 'Compress Image to 100KB Online Free',
    metaDescription: 'Reduce a JPG, PNG or WebP to under 100 KB with the target already set. Free, no upload, no sign-up. Shows the final size and dimensions.',
    h1: 'Compress Image to 100 KB',
    intro: 'Get a photo under 100 KB for a job portal, a form or a website. Choose your image and the tool compresses it to the 100 KB target.',
    guideTitle: 'Tips for a 100 KB limit',
    guide: [
      '100 KB is enough for a sharp portrait or a readable document scan in most cases, so the tool can usually stay at your original dimensions and only adjust quality.',
      'For a website, you can also convert the image to WebP with the Image to WebP tool. At the same file size WebP usually keeps more detail than JPG.',
      'If a scanned document must stay readable, crop the page edges first and check small print in the downloaded file.',
    ],
    steps: IMAGE_STEPS('100 KB'),
    faqs: [
      { q: 'How do I compress an image to 100 KB?', a: 'Select the image and click Compress. The 100 KB target is preselected and the tool keeps as much quality as fits under it.' },
      { q: 'Will my image lose quality at 100 KB?', a: 'JPEG compression is lossy, but at 100 KB most portraits and documents still look clear. Compare the result before you upload it.' },
      { q: 'Can I compress several images to 100 KB at once?', a: 'This page handles one image at a time. For a batch, use the bulk image compressor.' },
    ],
    keywords: ['compress image to 100kb', 'resize image to 100kb', 'reduce image size to 100kb', 'jpg to 100kb'],
  },
  {
    slug: 'compress-image-to-200kb',
    kind: 'image',
    targetKb: 200,
    label: '200 KB',
    title: 'Compress Image to 200KB Online Free',
    metaDescription: 'Compress a photo to under 200 KB while keeping it sharp. The 200 KB target is preselected. Free browser tool for JPG, PNG and WebP.',
    h1: 'Compress Image to 200 KB',
    intro: 'Bring a large phone or camera photo under 200 KB. This limit usually keeps the full picture clear while cutting the file size sharply.',
    guideTitle: 'Why 200 KB is a good balance',
    guide: [
      'Modern phone photos are often several megabytes. Compressing to 200 KB usually removes detail you cannot see on screen while keeping faces and text crisp.',
      'If the original is very large, the tool may also reduce the pixel dimensions. For screens and forms that rarely matters, but keep the original if you might print it.',
    ],
    steps: IMAGE_STEPS('200 KB'),
    faqs: [
      { q: 'How do I compress a JPEG to 200 KB?', a: 'Select the photo here and click Compress. The tool targets 200 KB and reports the final size.' },
      { q: 'Is 200 KB good enough for a profile photo?', a: 'Yes, for almost every website and app. Most display profile photos much smaller than a 200 KB image.' },
    ],
    keywords: ['compress image to 200kb', 'compress jpeg to 200kb', 'resize image to 200kb', 'reduce photo size to 200kb'],
  },
  {
    slug: 'signature-resize',
    kind: 'image',
    targetKb: 20,
    label: '20 KB',
    title: 'Signature Resize Online to 20KB Free',
    metaDescription: 'Resize a scanned signature to under 20 KB for online applications. Tips for a clean, readable signature image. Free, runs in your browser.',
    h1: 'Resize Signature Image to 20 KB',
    intro: 'Make a scanned or photographed signature small enough for an online application. The target is set to 20 KB, which many forms use for signatures, and you can change it if yours asks for another size.',
    guideTitle: 'How to get a clean signature image',
    guide: [
      'Sign with a dark pen on plain white paper and take the photo in daylight without a shadow across the page.',
      'Crop tightly around the signature with the crop tool before compressing. A signature with little white space around it stays readable at a smaller file size.',
      'Check the form instructions for pixel dimensions as well as file size. If they ask for exact dimensions, resize to those first and then compress.',
      'Open the result and zoom in. If the strokes look broken, try a slightly larger target, or rescan with darker ink.',
    ],
    steps: [
      'Crop your signature photo so only the signature and a little white space remain.',
      'Select the cropped image here. The target is preset to 20 KB; change it if your form asks for a different limit.',
      'Click Compress, check that the signature is still readable, and download it.',
    ],
    faqs: [
      { q: 'How do I resize my signature to 20 KB?', a: 'Crop the signature, select it on this page and click Compress. The tool reduces quality and, if needed, dimensions until the file is under 20 KB.' },
      { q: 'What if my form needs the signature between 10 KB and 20 KB?', a: 'Check the final size after compressing. If it is below the minimum, set a target such as 18 KB and try again.' },
      { q: 'Can I resize my photo and signature for the same form?', a: 'Yes. Compress the photo first with the size the form asks for, such as 50 KB, then come back here for the signature. Crop each one separately so neither has extra background.' },
      { q: 'Should I save my signature as JPG or PNG?', a: 'Use the format the form asks for. Most accept JPG. If the result must be PNG, keep in mind a PNG of a full photo is usually larger than the same image as JPG.' },
    ],
    keywords: ['signature resize', 'signature resizer', 'resize signature to 20kb', 'photo and signature resize', 'signature resize online', 'reduce signature size'],
  },
  {
    slug: 'compress-pdf-to-100kb',
    kind: 'pdf',
    targetKb: 100,
    label: '100 KB',
    title: 'Compress PDF to 100KB Online Free',
    metaDescription: 'Compress a PDF to under 100 KB for a form upload. Target size preselected; tries lossless first. Free, runs in your browser.',
    h1: 'Compress PDF to 100 KB',
    intro: 'Get a PDF under 100 KB for an application or portal upload. The 100 KB target is already set.',
    guideTitle: 'What to expect at 100 KB',
    guide: [
      'The tool first tries lossless optimisation, which keeps text selectable. If that already fits under 100 KB, you are done.',
      'If it does not fit, pages are turned into images to reach the target. The result looks the same on screen but text is no longer selectable, and links and form fields are removed.',
      '100 KB is tight for multi-page scans. If the result is still too large, extract only the pages the form needs and compress those.',
    ],
    steps: PDF_STEPS('100 KB'),
    faqs: [
      { q: 'How do I compress a PDF to 100 KB?', a: 'Select the PDF here and click Compress PDF. The target is set to 100 KB, and the tool tells you whether it reached it.' },
      { q: 'Why can my PDF not reach 100 KB?', a: 'Long or image-heavy documents may not fit even as low-resolution images. Remove pages you do not need, then try again.' },
      { q: 'Will my PDF still be readable?', a: 'Usually yes for one or two pages. Always open the result and read the smallest text before uploading.' },
    ],
    keywords: ['compress pdf to 100kb', 'reduce pdf size to 100kb', 'pdf compress 100kb'],
  },
  {
    slug: 'compress-pdf-to-200kb',
    kind: 'pdf',
    targetKb: 200,
    label: '200 KB',
    title: 'Compress PDF to 200KB Online Free',
    metaDescription: 'Reduce a PDF to under 200 KB for application forms. The 200 KB target is preselected. Lossless first, image compression only if needed.',
    h1: 'Compress PDF to 200 KB',
    intro: 'Bring a PDF under 200 KB for an online application or portal. Choose the file and the tool compresses it to the 200 KB target.',
    guideTitle: 'Tips for a 200 KB PDF',
    guide: [
      'A one or two page scan usually fits in 200 KB and stays readable. The tool tries lossless optimisation first and only converts pages to images if it has to.',
      'Scan documents in black and white or grayscale if the form allows it. Colour scans are much larger.',
      'If you are combining several documents, merge them first, then compress the merged PDF once.',
    ],
    steps: PDF_STEPS('200 KB'),
    faqs: [
      { q: 'How do I reduce a PDF to 200 KB?', a: 'Select the PDF on this page and click Compress PDF. The target is already 200 KB. Check the reported size and open the file before uploading.' },
      { q: 'Does compressing to 200 KB remove text?', a: 'Only if lossless compression cannot reach 200 KB. In that case pages become images and text is no longer selectable, though it still looks the same.' },
    ],
    keywords: ['compress pdf to 200kb', 'reduce pdf size to 200kb', 'pdf compress 200kb', 'compress pdf 200kb'],
  },
  {
    slug: 'compress-pdf-to-500kb',
    kind: 'pdf',
    targetKb: 500,
    label: '500 KB',
    title: 'Compress PDF to 500KB Online Free',
    metaDescription: 'Compress a PDF to under 500 KB with the target preselected. Keeps text selectable when possible. Free browser tool, no sign-up.',
    h1: 'Compress PDF to 500 KB',
    intro: 'Reduce a PDF to under 500 KB for email attachments and upload portals. The 500 KB target is already selected.',
    guideTitle: 'Keeping quality at 500 KB',
    guide: [
      'Text documents and forms often fit under 500 KB with lossless optimisation alone, so links and selectable text are kept.',
      'Scanned multi-page documents may need the image mode. Check the smallest text in the result.',
    ],
    steps: PDF_STEPS('500 KB'),
    faqs: [
      { q: 'How do I compress a PDF to 500 KB?', a: 'Select the PDF here and click Compress PDF. The 500 KB target is preset.' },
      { q: 'Can I keep text selectable under 500 KB?', a: 'Often, yes. If lossless compression fits, the tool keeps the text. The result message tells you which method was used.' },
    ],
    keywords: ['compress pdf to 500kb', 'reduce pdf size to 500kb', 'pdf compress 500kb'],
  },
  {
    slug: 'compress-pdf-to-1mb',
    kind: 'pdf',
    targetKb: 1000,
    label: '1 MB',
    title: 'Compress PDF to 1MB Online Free',
    metaDescription: 'Compress a large PDF to under 1 MB for email or upload. Target preselected, lossless first. Free and runs in your browser.',
    h1: 'Compress PDF to 1 MB',
    intro: 'Make a large PDF small enough for email or an upload limit of 1 MB. The target is already set.',
    guideTitle: 'Getting a big PDF under 1 MB',
    guide: [
      'Many PDFs are large because of embedded photos. Lossless optimisation often gets them under 1 MB without changing how they look.',
      'The tool measures 1 MB as 1,000,000 bytes. Some portals use 1,048,576 bytes, so a result under 1,000,000 fits both.',
      'If a long scan still does not fit, split it and upload the parts, or remove pages the recipient does not need.',
    ],
    steps: PDF_STEPS('1 MB'),
    faqs: [
      { q: 'How do I compress a PDF to 1 MB?', a: 'Select the PDF here and click Compress PDF. The 1 MB target is preset, and the tool reports the final size in KB and bytes.' },
      { q: 'Can I compress a 10 MB PDF to 1 MB?', a: 'Often, especially if the size comes from photos. Very long scanned documents may need to be split first.' },
    ],
    keywords: ['compress pdf to 1mb', 'reduce pdf size to 1mb', 'pdf compress 1mb', 'compress pdf under 1mb'],
  },
  {
    slug: 'compress-image-to-30kb',
    kind: 'image',
    targetKb: 30,
    label: '30 KB',
    title: 'Compress Image to 30KB Online Free',
    metaDescription: 'Reduce a photo to under 30 KB for exam and job application forms. The 30 KB target is preselected. Free, runs in your browser, no sign-up.',
    h1: 'Compress Image to 30 KB',
    intro: 'Get a passport-style photo or a scan under 30 KB. The 30 KB target is already selected, so choose your image and compress.',
    guideTitle: 'Getting a sharp photo under 30 KB',
    guide: [
      '30 KB leaves a little more room than 20 KB, so a cropped head-and-shoulders photo can often stay at its full size with only the JPEG quality lowered. Larger photos may still be scaled down, and the new dimensions are shown.',
      'Use the crop tool to remove everything except what the form needs before compressing. Cropping is the easiest way to keep detail at a small file size.',
      'If the form sets a range such as 10 KB to 30 KB, look at the reported size before uploading. A plain photo can come out well below 30 KB.',
    ],
    steps: IMAGE_STEPS('30 KB'),
    faqs: [
      { q: 'How do I compress a photo to 30 KB?', a: 'Select the photo on this page and click Compress. The 30 KB target is preset and the tool keeps the highest quality that fits.' },
      { q: 'Can I compress to 25 KB or 35 KB instead?', a: 'Yes. Type any number of KB in the target field before you compress.' },
      { q: 'Why did my image get smaller in pixels?', a: 'When lowering quality alone cannot reach 30 KB, the tool also reduces the width and height. Crop the photo first to avoid this.' },
    ],
    keywords: ['compress image to 30kb', 'resize image to 30kb', 'photo resize 30kb', 'compress image to 25kb', 'compress image to 40kb'],
  },
  {
    slug: 'compress-image-to-500kb',
    kind: 'image',
    targetKb: 500,
    label: '500 KB',
    title: 'Compress Image to 500KB Online Free',
    metaDescription: 'Compress a large phone or camera photo to under 500 KB without visible quality loss. Target preselected. Free browser tool for JPG, PNG, WebP.',
    h1: 'Compress Image to 500 KB',
    intro: 'Bring a multi-megabyte photo under 500 KB for an upload limit, a listing or an email, while keeping it sharp enough to view full screen.',
    guideTitle: 'Why 500 KB rarely needs smaller dimensions',
    guide: [
      '500 KB is a generous limit. For most phone photos the tool reaches it by lowering JPEG quality slightly, so the width and height usually stay the same.',
      'If you need the photo for print, keep the original as well. A compressed copy is best for screens and uploads.',
      'For many photos at once, use the bulk image compressor, which can target 0.5 MB for every image in a batch.',
    ],
    steps: IMAGE_STEPS('500 KB'),
    faqs: [
      { q: 'How do I compress a photo to 500 KB?', a: 'Select it here and click Compress. The 500 KB target is preset.' },
      { q: 'Will a 500 KB photo look worse?', a: 'Usually not on a phone or computer screen. Compare it with the original before deleting anything.' },
    ],
    keywords: ['compress image to 500kb', 'reduce image size to 500kb', 'compress jpg to 500kb', 'compress image to 300kb'],
  },
  {
    slug: 'compress-pdf-to-50kb',
    kind: 'pdf',
    targetKb: 50,
    label: '50 KB',
    title: 'Compress PDF to 50KB Online Free',
    metaDescription: 'Compress a one-page PDF to under 50 KB for strict upload limits. Target preselected. Tips for keeping text readable. Free, in your browser.',
    h1: 'Compress PDF to 50 KB',
    intro: 'Squeeze a one-page document such as a certificate or ID scan under 50 KB. The target is already set to 50 KB.',
    guideTitle: 'Working within a 50 KB limit',
    guide: [
      '50 KB is very small for a PDF. It usually works for a single page, and rarely for multi-page scans. Upload only the page the form asks for.',
      'If the page is a scan, it will almost certainly be converted to an image to fit. Read the smallest text in the result before you submit it.',
      'If the form accepts JPG as well as PDF, an image of a single page compressed to 50 KB is often clearer than a PDF of the same size.',
    ],
    steps: PDF_STEPS('50 KB'),
    faqs: [
      { q: 'How do I compress a PDF to 50 KB?', a: 'Select a one-page PDF here and click Compress PDF. The 50 KB target is preset. For longer files, extract the page you need first.' },
      { q: 'Why can I not get my PDF under 50 KB?', a: 'Multi-page or colour scans contain too much detail for 50 KB. Remove pages, or scan in grayscale if the form allows it.' },
      { q: 'Can I compress a PDF to 20 KB?', a: 'Sometimes, for a simple single page. Enter 20 in the custom target and check that the text is still readable.' },
    ],
    keywords: ['compress pdf to 50kb', 'reduce pdf size to 50kb', 'compress pdf to 20kb', 'compress pdf to 80kb'],
  },
  {
    slug: 'compress-pdf-to-300kb',
    kind: 'pdf',
    targetKb: 300,
    label: '300 KB',
    title: 'Compress PDF to 300KB Online Free',
    metaDescription: 'Reduce a PDF to under 300 KB for certificates and application uploads. Target preselected; keeps text when lossless is enough. Free.',
    h1: 'Compress PDF to 300 KB',
    intro: 'Get certificates, mark sheets and application documents under 300 KB. The 300 KB target is already selected.',
    guideTitle: 'Fitting documents into 300 KB',
    guide: [
      'Two or three scanned pages usually fit in 300 KB. The tool tries lossless optimisation first, which keeps text selectable when the file is mostly text.',
      'If several certificates go in one upload, merge them first and compress the merged file once, rather than compressing each and merging afterwards.',
      'Scans made with a phone app often include a coloured background. Cropping the page edges and using grayscale reduce the size a lot.',
    ],
    steps: PDF_STEPS('300 KB'),
    faqs: [
      { q: 'How do I compress a PDF to 300 KB?', a: 'Select the PDF here and click Compress PDF. The tool targets 300 KB and reports the final size in KB and bytes.' },
      { q: 'Can I compress to 250 KB or 400 KB instead?', a: 'Yes. Type any value in the custom target field, for example 250 or 400.' },
    ],
    keywords: ['compress pdf to 300kb', 'reduce pdf size to 300kb', 'compress pdf to 250kb', 'compress pdf to 400kb'],
  },
  {
    slug: 'compress-pdf-to-2mb',
    kind: 'pdf',
    targetKb: 2000,
    label: '2 MB',
    title: 'Compress PDF to 2MB Online Free',
    metaDescription: 'Compress a large PDF to under 2 MB for email and portals. Target preselected, lossless first so text stays selectable. Free browser tool.',
    h1: 'Compress PDF to 2 MB',
    intro: 'Make a large report, presentation export or scan small enough for a 2 MB upload or email limit.',
    guideTitle: 'Most PDFs fit in 2 MB without losing text',
    guide: [
      'Large PDFs are usually large because of photos or embedded fonts. Lossless optimisation often brings them under 2 MB with no visible change and with text, links and bookmarks kept.',
      'The tool measures 2 MB as 2,000,000 bytes, which also fits portals that count 2 MB as 2,097,152 bytes.',
      'If a very long scan will not fit, split it into parts or remove pages that are not needed.',
    ],
    steps: PDF_STEPS('2 MB'),
    faqs: [
      { q: 'How do I compress a PDF to 2 MB?', a: 'Select the PDF here and click Compress PDF. The 2 MB target is preset.' },
      { q: 'Can I compress a 20 MB PDF to 2 MB?', a: 'Often, if most of the size comes from photos. Check the result message to see whether lossless compression was enough.' },
      { q: 'What about 3 MB or 10 MB limits?', a: 'Use the full Compress PDF tool and type your limit in KB, for example 3000 for 3 MB.' },
    ],
    keywords: ['compress pdf to 2mb', 'reduce pdf size to 2mb', 'compress pdf to 3mb', 'compress pdf to 10mb'],
  },
  {
    slug: 'jpg-to-pdf-under-200kb',
    kind: 'jpgpdf',
    targetKb: 200,
    label: '200 KB',
    title: 'JPG to PDF Under 200KB Online Free',
    metaDescription: 'Convert JPG photos to one PDF under 200 KB for online forms. The 200 KB limit is preselected and pages keep their size. Free, in your browser.',
    h1: 'JPG to PDF Under 200 KB',
    intro: 'Turn one or more photos into a single PDF that fits a 200 KB upload limit. The limit is already selected; add your images and convert.',
    guideTitle: 'How the 200 KB limit is met',
    guide: [
      'The 200 KB budget is shared evenly between the images. Each image is compressed to its share by lowering JPEG quality first, then its pixel size if needed, and the whole PDF is checked against 200,000 bytes.',
      'Every page keeps the size of the original photo, so the PDF looks the same in a viewer. Only the detail inside each page is reduced.',
      'Fewer pages means more detail per page. If the form only asks for one document, upload only that page.',
      'Photograph documents flat, in good light, and crop the edges first. A clean photo stays readable at a much smaller size.',
    ],
    steps: [
      'Select up to 20 JPG or PNG images and drag them into the order the form expects.',
      'The maximum PDF size is already 200 KB. Change it if your form asks for a different limit.',
      'Click Convert to PDF, check the reported size, open the PDF to confirm the text is readable, then upload it.',
    ],
    faqs: [
      { q: 'How do I convert a JPG to PDF under 200 KB?', a: 'Add the JPG on this page and click Convert to PDF. The 200 KB limit is preset, and the result shows the final size in KB and bytes.' },
      { q: 'Can I put several photos in one PDF under 200 KB?', a: 'Yes. The limit is shared between the images. With many pages each one gets less detail, so check the smallest text before uploading.' },
      { q: 'Will my PDF pages become smaller?', a: 'No. Each page keeps the dimensions of its original image. If a photo has to be reduced in pixels to fit, it is stretched back to the same page size.' },
      { q: 'What if it cannot reach 200 KB?', a: 'The tool tells you and gives you the smallest PDF it made. Remove pages you do not need, or crop the photos, and try again.' },
    ],
    keywords: ['jpg to pdf under 200kb', 'jpg to pdf 200kb', 'image to pdf under 200kb', 'photo to pdf under 200kb', 'convert jpg to pdf under 200kb'],
  },
  {
    slug: 'jpg-to-pdf-under-100kb',
    kind: 'jpgpdf',
    targetKb: 100,
    label: '100 KB',
    title: 'JPG to PDF Under 100KB Online Free',
    metaDescription: 'Make a PDF from JPG photos under 100 KB for strict upload limits. 100 KB preselected, pages keep their size. Free and runs in your browser.',
    h1: 'JPG to PDF Under 100 KB',
    intro: 'Convert a photo of a certificate, ID or form to a PDF under 100 KB. The 100 KB limit is already selected.',
    guideTitle: 'Making 100 KB work',
    guide: [
      '100 KB is tight for more than one or two pages. The budget is split evenly, so a single page gets the whole 100 KB and stays much clearer.',
      'Crop away the table or background around the document before converting. Less background leaves more of the budget for text.',
      'If the form accepts grayscale, convert the photo to black and white first. Colour noise from phone cameras takes a lot of space.',
    ],
    steps: [
      'Select one or two JPG or PNG images, cropped to the document.',
      'The maximum PDF size is already 100 KB. Click Convert to PDF.',
      'Check the reported size and open the PDF to read the smallest text before uploading.',
    ],
    faqs: [
      { q: 'How do I make a JPG to PDF under 100 KB?', a: 'Add the image here and click Convert to PDF. The 100 KB limit is preset and the result shows the final size.' },
      { q: 'Can I get a PDF under 50 KB?', a: 'Often, for a single cropped page. Type 50 in the Custom field and check the text is still readable.' },
      { q: 'Why is my text blurry at 100 KB?', a: 'There are too many pages or too much background for the budget. Crop the photo, use fewer pages, or raise the limit if the form allows it.' },
    ],
    keywords: ['jpg to pdf under 100kb', 'jpg to pdf 100kb', 'image to pdf under 100kb', 'jpg to pdf under 50kb'],
  },
]

// Sorted so size links read smallest to largest; the signature page stays after the image sizes.
export const SIZE_PAGES = [...PAGES].sort((a, b) =>
  a.kind.localeCompare(b.kind) || Number(a.slug === 'signature-resize') - Number(b.slug === 'signature-resize') || a.targetKb - b.targetKb)

export function getSizePage(slug: string) {
  return SIZE_PAGES.find(p => p.slug === slug)
}

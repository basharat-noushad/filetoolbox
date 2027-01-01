// ─────────────────────────────────────────────────────────────────────────────
// blogPosts.ts — SEO-optimised content for all 9 blog posts
// BlogSection supports: paragraphs, steps (numbered <ol>), bullets (<ul>), tip
// BlogPost supports: faqs for FAQ schema + People Also Ask
// ─────────────────────────────────────────────────────────────────────────────

export type BlogSection = {
  heading?: string
  paragraphs?: string[]      // plain prose paragraphs
  steps?: string[]           // numbered <ol> list — use for how-to procedures
  bullets?: string[]         // unordered <ul> list — use for feature lists, examples
  tip?: string               // highlighted callout box
}

export type BlogFaq = {
  q: string
  a: string
}

export type BlogPost = {
  slug: string
  title: string
  metaTitle: string         // keep under 60 chars
  metaDescription: string   // 120–155 chars
  excerpt: string
  category: 'PDF Guide' | 'Image Guide'
  readTime: string
  datePublished: string     // ISO 8601
  dateModified: string
  relatedTool: string       // primary tool slug
  relatedTools: string[]    // secondary tool slugs
  keywords: string[]
  sections: BlogSection[]
  faqs: BlogFaq[]           // renders as FAQ section + FAQ schema
}

export const BLOG_POSTS: BlogPost[] = [

  // ── 1 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-compress-pdf-without-losing-quality',
    title: "How to Compress a PDF: Lossless Options and Size Limits",
    metaTitle: "How to Compress a PDF and Meet an Upload Limit",
    metaDescription: "Choose lossless PDF compression or a file-size target. Try a 200 KB example and learn what to check before submitting your file.",
    excerpt: "Start with a lossless attempt, compare the actual file sizes, and keep your original. A smaller PDF is useful only if it still meets your document requirements.",
    category: 'PDF Guide',
    readTime: "3 min read",
    datePublished: '2025-05-01',
    dateModified: "2026-11-30",
    relatedTool: 'compress-pdf',
    relatedTools: ['merge-pdf', 'split-pdf', 'delete-pdf-pages'],
    keywords: ['compress pdf', 'reduce pdf size', 'compress pdf without losing quality', 'how to compress pdf', 'make pdf smaller'],
    sections: [
  {
    "heading": "What this compressor changes",
    "paragraphs": [
      "In Lossless mode, the tool rewrites the PDF structure without lowering image resolution or turning pages into images. A document that already uses efficient structures may show little or no reduction. The tool keeps the original when rewriting it would make it larger."
    ]
  },
  {
    "heading": "Compress your PDF and check the result",
    "paragraphs": [],
    "steps": [
      "Open Compress PDF and select one file up to 50 MB.",
      "Select Lossless to keep selectable text, or choose Target size and enter your upload limit. Keep the browser tab open while the file is compressed.",
      "Read the size comparison and download the result. In Target size mode, check whether the tool reports that the file fits.",
      "Open the downloaded file and check page count, text, diagrams and any interactive content before sharing."
    ]
  },
  {
    "heading": "Can I compress a PDF to 200 KB or 1 MB?",
    "paragraphs": [
      "Yes. In the Compress PDF tool, choose Target size and select 200 KB or 1 MB. The tool tries lossless compression first. If it still needs a smaller file, it rebuilds the pages as images and adjusts quality and resolution.",
      "Try the sample application attachment linked on the tool page. In desktop Chrome, the 445 KB sample came out at 192.2 KB as shown by the tool. Open the result and check the smallest line of text before using the same settings on your own file.",
      "In a second desktop Chrome test, a 36-page sample report started at about 1.60 MB and came out at 456.8 KB. It still exceeded 200 KB. If your result remains too large, compress just the pages the recipient asks for, or ask whether separate files are accepted."
    ]
  },
  {
    "heading": "Keep a signed original",
    "paragraphs": [
      "Rewriting a PDF can affect digital signatures and specialized document features. Keep the source file, and do not replace an official signed copy with an optimized one without checking the recipient requirements. Password-protected PDFs need to be unlocked first by someone authorized to modify them."
    ]
  },
  {
    "heading": "For email attachments",
    "paragraphs": [
      "Check the attachment limit used by both sender and recipient. Compare the downloaded size against that actual limit rather than assuming every mail service accepts the same size. If the document still does not fit, use an approved file-sharing method or split it only when that is acceptable."
    ]
  }
],
    faqs: [
  {
    "q": "Why did my PDF not get smaller?",
    "a": "In Lossless mode, the tool keeps image resolution, so a scan can stay close to its original size. Use Target size if a smaller file matters more than selectable text."
  },
  {
    "q": "Which mode should I use for a size limit?",
    "a": "Try Lossless first if you need selectable text. If the file remains over the limit and rasterized pages are acceptable, use Target size and check the output for legibility."
  },
  {
    "q": "Is the PDF uploaded?",
    "a": "Compression happens in your browser. The current file picker accepts one PDF up to 50 MB."
  }
],
  },

  // ── 2 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-merge-pdf-files-online-free',
    title: "How to Merge PDF Files Online: Order, Limits and Checks",
    metaTitle: "How to Merge PDF Files Online for Free",
    metaDescription: "Merge up to 20 PDFs, JPGs and PNGs in your browser. Reorder files before merging and check page sizes, signatures and the downloaded PDF.",
    excerpt: "Combine reports, forms or attachments into one PDF. Check the selected order before merging and review the output before sending it.",
    category: 'PDF Guide',
    readTime: "3 min read",
    datePublished: '2025-05-01',
    dateModified: "2026-11-25",
    relatedTool: 'merge-pdf',
    relatedTools: ['split-pdf', 'reorder-pdf-pages', 'compress-pdf'],
    keywords: ['merge pdf', 'merge pdf files', 'combine pdf', 'join pdf online free', 'how to merge pdf'],
    sections: [
  {
    "heading": "Before you start",
    "paragraphs": [
      "Gather at least two files. You can mix PDFs, JPGs and PNGs in the same job, with up to 20 files and a 50 MB limit per file. Large collections can exceed your browser’s available memory. If a PDF is encrypted, unlock it only if you are authorized to do so."
    ]
  },
  {
    "heading": "Merge PDF files",
    "paragraphs": [],
    "steps": [
      "Open Merge PDF and select your files. Use Add more files if you need to include another document or image.",
      "Drag files into order or use the move buttons. The tool copies each PDF’s pages in their original order and combines the files in the order shown.",
      "Click the Merge button and wait for the result.",
      "Download merged.pdf and check page count and transitions between documents."
    ]
  },
  {
    "heading": "A simple order example",
    "paragraphs": [
      "Put a one-page cover before a three-page report and add a PNG at the end. The result should have five pages, with the cover on page 1, the report on pages 2 to 4 and the image on page 5. To move individual pages after merging, use Reorder PDF Pages."
    ]
  },
  {
    "heading": "Mixed page sizes and document features",
    "paragraphs": [
      "Copied PDF pages keep their dimensions, and each JPG or PNG becomes a separate page sized to the image. A landscape chart can sit beside portrait pages. Keep signed originals and check bookmarks, interactive forms and signatures separately if your workflow depends on them."
    ]
  },
  {
    "heading": "After merging",
    "paragraphs": [
      "Use Delete PDF Pages to remove an unwanted cover, or Split PDF if the recipient needs separate sections. Compression may help structural overhead but cannot guarantee a particular attachment size. Merging itself runs in the browser without sending PDFs to a processing server."
    ]
  }
],
    faqs: [
  {
    "q": "How many PDFs can I merge?",
    "a": "Select 2 to 20 PDFs, JPGs or PNGs, with a 50 MB limit per file. Available browser memory may limit large jobs."
  },
  {
    "q": "Does it change page dimensions?",
    "a": "Copied pages keep their original dimensions; the merge operation does not normalize page sizes."
  },
  {
    "q": "Does downloading replace my originals?",
    "a": "No. The result is a separate merged.pdf file."
  }
],
  },

  // ── 3 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'pdf-to-word-conversion-tips',
    title: "PDF to Word Conversion: Check Layout and Editable Text",
    metaTitle: "PDF to Word Conversion Tips for Editable DOCX Files",
    metaDescription: "Convert PDF to editable Word in your browser, use OCR for scanned pages, and check tables, reading order and layout in the downloaded DOCX.",
    excerpt: "PDF and Word store page content differently. Treat conversion as a starting point for editing and review the result against your original.",
    category: 'PDF Guide',
    readTime: "3 min read",
    datePublished: '2025-04-15',
    dateModified: "2026-11-25",
    relatedTool: 'pdf-to-word',
    relatedTools: ['word-to-pdf', 'ocr-pdf', 'compress-pdf'],
    keywords: ['pdf to word', 'convert pdf to word', 'pdf to docx', 'pdf to word online free', 'pdf to word tips'],
    sections: [
  {
    "heading": "Check whether the PDF contains text",
    "paragraphs": [
      "Try selecting a sentence in a PDF viewer. A page that is only a scanned picture usually needs optical character recognition before its words can become editable. Selection is a useful first check, although it does not prove that all text or reading order will convert correctly."
    ]
  },
  {
    "heading": "Convert PDF to Word",
    "paragraphs": [],
    "steps": [
      "Open PDF to Word and select one PDF up to 100 MB.",
      "If the document contains scanned pages, choose the scan language to help text recognition.",
      "Click Convert to Word. The tool tries browser conversion first. For files up to 4 MB, it can automatically send the PDF to the online converter if browser conversion fails or a scanned page cannot be read.",
      "Download the DOCX and compare it with the PDF in your word processor. Check whether the words you need are editable."
    ]
  },
  {
    "heading": "Review these details before editing",
    "paragraphs": [],
    "bullets": [
      "Check headers, footers and page breaks.",
      "Inspect tables cell by cell, especially merged cells and multi-page tables.",
      "Compare columns, reading order, symbols and font substitutions.",
      "Check that text is editable rather than an inserted image."
    ]
  },
  {
    "heading": "Scans and complex layouts",
    "paragraphs": [
      "The browser uses optical character recognition (OCR) on scanned pages. Compare the result with your original, especially names, dates and numbers. A page that the browser cannot read may remain a picture in the DOCX. Multi-column pages, forms and image-heavy designs can need manual reconstruction in Word."
    ]
  },
  {
    "heading": "When to use the online converter",
    "paragraphs": [
      "If the browser result has layout problems and your PDF is up to 4 MB, the result panel lets you try the online converter. This uploads the file for processing. Use an offline desktop converter for files that must stay on your device."
    ]
  }
],
    faqs: [
  {
    "q": "Does PDF to Word upload my file?",
    "a": "Conversion starts in your browser. For files up to 4 MB, the tool may upload the PDF automatically if the browser cannot convert it or read a scanned page. Choosing the online converter also uploads the file."
  },
  {
    "q": "Will formatting be identical?",
    "a": "Formatting can change. Review tables, fonts, columns and page breaks in the downloaded DOCX."
  },
  {
    "q": "Does it make scanned text editable automatically?",
    "a": "The browser tries OCR on scanned pages. Proofread the recognized text. Unreadable pages may remain pictures in the DOCX."
  }
],
  },

  // ── 4 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'webp-vs-jpg-vs-png-which-format',
    title: "WebP vs JPG vs PNG: Choose an Image Format by Task",
    metaTitle: "WebP vs JPG vs PNG: Photos, Transparency and Exports",
    metaDescription: "Compare JPG, PNG and WebP for photos, transparent graphics and web uploads. Understand lossy conversion and test your actual exported image.",
    excerpt: "Choose based on the image and where it will be used. There is no universal smallest format or quality setting for every file.",
    category: 'Image Guide',
    readTime: "10 min read",
    datePublished: '2025-04-10',
    dateModified: "2027-01-01",
    relatedTool: 'image-to-webp',
    relatedTools: ['png-to-jpg', 'jpg-to-png', 'compress-image'],
    keywords: ['webp vs jpg', 'webp vs png', 'jpg vs png', 'image format comparison', 'best image format web'],
    sections: [
  {
    "paragraphs": [
      "Use JPG for photos that must open everywhere, PNG for screenshots, logos and anything with transparency or hard edges, and WebP for images you publish on a website. WebP can do the job of both of the others, but it is only the right choice when the place receiving the file accepts it. The real question is never which format is best in general; it is what this image is, and where it is going next.",
      "This guide explains what each format is good at, gives you a quick way to decide, walks through a fair side-by-side test, and lists the mistakes that cause blurry logos, white boxes and bloated pages. It is based on how the PDF and Image converters actually behave, so the notes on quality sliders and transparency match what you will see."
    ]
  },
  {
    "heading": "When the format choice matters",
    "paragraphs": [
      "For a single photo you email to a friend, the format barely matters. It starts to matter when a file is uploaded to a form with rules, published on a page that thousands of people load, or edited again later. In those cases a poor choice shows up as a rejected upload, a slow page or a degraded image.",
      "Common situations where you need to decide on purpose:"
    ],
    "bullets": [
      "Uploading to a government, job or print portal that says \"JPG or PNG only\" and rejects a WebP file you saved from a website.",
      "Publishing photos on a blog or shop, where smaller files help pages load faster, especially on mobile connections.",
      "Exporting a logo or signature that must sit on top of coloured backgrounds without a white box around it.",
      "Keeping a screenshot with small text crisp, where JPEG compression leaves fuzzy halos around letters.",
      "Receiving a .webp file from a website and needing something your editor, email client or printer understands."
    ]
  },
  {
    "heading": "JPG: photographs and maximum compatibility",
    "paragraphs": [
      "JPG (also written JPEG) uses lossy compression, which means it discards detail the eye is least likely to notice. That works very well for photographs, with smooth gradients and natural texture, and it is accepted by virtually every website, app, printer and upload form. It is the safest format when you do not know what will receive the file.",
      "JPG has two limits you should plan around. It cannot store transparency, and every re-save at lossy settings throws away a little more detail. The PNG to JPG tool fills transparent areas with solid white before encoding, so a cut-out product photo or logo will come out with a white background. Its quality slider starts at 85%, and you can convert up to 20 images at once; several files download together as a ZIP."
    ]
  },
  {
    "heading": "PNG: transparency, screenshots and sharp graphics",
    "paragraphs": [
      "PNG is lossless, so the pixels you save are the pixels you get back, and it supports transparency. That makes it the right format for logos, icons, interface screenshots, diagrams and signatures, where flat colour and crisp edges are the whole point. It is also a good working format while you edit, because saving it repeatedly does not degrade it.",
      "The trade-off is size. A full-resolution photograph saved as PNG is usually far larger than the same photo as JPG, because lossless encoding has to keep every bit of natural noise. And converting an existing JPG to PNG does not bring back detail the JPG already lost; it just stores the damaged pixels losslessly. The JPG to PNG tool is useful for a different reason: it has an optional transparent-background mode for images with a plain backdrop, such as a signature photographed on white paper."
    ],
    "tip": "If you need a logo with a see-through background, start from a PNG or WebP that already has one. Turning a flat JPG transparent only works cleanly when the background is a single even colour."
  },
  {
    "heading": "WebP: modern web delivery",
    "paragraphs": [
      "WebP was designed for the web. It supports lossy and lossless encoding, and it supports transparency, so one format can replace both JPG and PNG on a site. In many cases a WebP is smaller than a comparable JPG or PNG, which helps pages load faster, but the saving depends on the image, so measure instead of assuming.",
      "Browser support is no longer the obstacle; current versions of Chrome, Firefox, Safari and Edge display WebP. The obstacles are downstream: older editing software, some email clients, print shops and upload forms still refuse it. If you only need to publish on your own site, WebP is a strong default. If the file will travel to other people or systems, keep a JPG or PNG copy too.",
      "The JPG to WebP tool accepts a JPG or PNG, one file at a time, and exposes a quality slider from 10% to 100% that starts at 85%. Because the slider controls lossy encoding, do not assume the output is lossless. After converting it shows the original and WebP sizes side by side so you can see the real difference for your file."
    ]
  },
  {
    "heading": "How to compare formats fairly on your own image",
    "paragraphs": [
      "A five-minute test beats any rule of thumb, because results depend on your image. Use the same source and the same dimensions for every candidate."
    ],
    "steps": [
      "Keep your original untouched and work on copies, so you can always go back to the best version.",
      "Convert a copy with the right tool: JPG to WebP for a web export, PNG to JPG for a JPEG-only destination, or JPG to PNG if you need lossless output or transparency.",
      "Compare file sizes in KB and confirm the pixel dimensions are identical; if dimensions differ, the comparison is meaningless.",
      "Zoom in on text, edges, skin tones, gradients and any transparent areas at the size viewers will actually see, and look for banding, halos and blockiness.",
      "If the result is too large or too soft, change the quality slider in small steps of 5 to 10 points and re-check, then pick the smallest file that still looks right."
    ],
    "tip": "Always compare the result against the original file, not against the previous export. Comparing one lossy version to another hides cumulative damage."
  },
  {
    "heading": "Format quick reference",
    "bullets": [
      "JPG: lossy, no transparency, best for photos, accepted almost everywhere. Quality slider in the PNG to JPG tool starts at 85%.",
      "PNG: lossless, transparency supported, best for screenshots, logos, icons and text-heavy graphics. Large for photographs.",
      "WebP: lossy or lossless, transparency supported, best for websites. Check that the destination accepts it.",
      "Transparency: PNG and WebP keep it; JPG cannot, and the PNG to JPG tool replaces it with white.",
      "Quality slider range in the JPG to WebP tool: 10% to 100%, default 85%. Lower means a smaller, softer file.",
      "Batch limits: PNG to JPG and JPG to PNG accept up to 20 images and return a ZIP; JPG to WebP converts one image at a time.",
      "Processing happens in your browser, so the image is not uploaded to a server for these conversions.",
      "Going from WebP to an older format: use WebP to JPG or WebP to PNG depending on whether you need transparency."
    ]
  },
  {
    "heading": "Common mistakes and how to fix them",
    "bullets": [
      "A transparent logo has a white box after conversion. JPG has no alpha channel, so the PNG to JPG tool paints white behind it. Fix: keep the PNG or WebP for that use, or place the logo on the intended background colour before exporting.",
      "The photo got bigger after converting to PNG. Lossless encoding of photographic detail is expensive. Fix: export photos as JPG or WebP, and keep PNG for flat graphics.",
      "The image looks worse after several round trips. Each lossy save removes detail. Fix: always convert from the original file, not from a previous export.",
      "A website or form rejects your .webp file. The destination may not accept WebP. Fix: convert it with WebP to JPG or WebP to PNG and upload that.",
      "The WebP is not much smaller than the JPG. Some images, especially already heavily compressed ones, gain little. Fix: compare sizes, lower the quality a little, or simply keep the JPG.",
      "Text in a screenshot looks fuzzy. Lossy compression smears fine edges. Fix: use PNG, or raise the WebP quality well above the default.",
      "The converted file will not open or seems unchanged. Some browsers cannot decode or encode every format. Fix: try a current version of Chrome, Edge, Firefox or Safari and check the downloaded file's type and size."
    ]
  },
  {
    "heading": "Tips for the best results",
    "paragraphs": [
      "Format is only half of image weight; dimensions matter just as much. A 4000-pixel-wide photo displayed in a 800-pixel column wastes bytes in any format, so resize first and then convert. Photos straight from a phone are often far larger than any web page needs.",
      "Choose by content. Photographs go to JPG or WebP, flat graphics and text to PNG or lossless output. A page with both can use both formats, and there is no rule that every image on a site must match.",
      "Keep an archive copy. Store the original or a PNG master, and produce delivery versions from it. That way you can re-export to a new format or size later without stacking compression damage.",
      "Decide on a quality target by eye, not by number. A value that looks fine for a photograph may be visibly poor for a gradient or a line drawing, so test the harder images in your set first."
    ],
    "tip": "For a web page, convert to WebP, check the size saving shown by the tool, and keep the JPG as a fallback if you are unsure that every system you care about handles WebP."
  },
  {
    "heading": "Related image tasks",
    "paragraphs": [
      "Once you know the format you need, these tools cover the next step:"
    ],
    "bullets": [
      "Use the Compress Image tool to reduce a JPG, PNG or WebP further, either by quality or to a target file size, with the option to output WebP.",
      "Use PNG to JPG when a destination insists on JPEG and you have PNG or WebP files to convert in batches.",
      "Use JPG to PNG when you need lossless output or want to remove a plain background and get a transparent PNG.",
      "Use WebP to JPG or WebP to PNG to turn a downloaded WebP into a file any program can open.",
      "Use Resize Image before converting if the image is larger than it will ever be displayed."
    ]
  }
],
    faqs: [
  {
    "q": "Is WebP always smaller than JPG or PNG?",
    "a": "No. Size depends on the image content, its dimensions and the quality setting you choose. Many photos and graphics shrink noticeably, but already compressed or very small images can gain little, so compare the actual sizes the tool reports for your own file."
  },
  {
    "q": "Should I use JPG or WebP for my website?",
    "a": "WebP is a good default for your own site because it supports modern compression and transparency and is shown by current browsers. Keep JPG when the image will be downloaded, emailed, printed or uploaded elsewhere, since JPG is accepted almost everywhere."
  },
  {
    "q": "Does converting JPG to PNG improve quality?",
    "a": "No. The JPG has already lost detail, and PNG stores those pixels without adding any back. The file usually becomes larger. Convert to PNG only when you need lossless storage for further editing or want to make a plain background transparent."
  },
  {
    "q": "Why did my transparent background turn white?",
    "a": "JPG cannot store transparency. When the PNG to JPG tool converts an image, it fills transparent areas with white before saving. Keep the file as PNG or WebP if you need the see-through background."
  },
  {
    "q": "Is the WebP from the converter lossless?",
    "a": "Not necessarily. The JPG to WebP tool has a quality slider from 10% to 100% that starts at 85%, so it creates a lossy file unless you rely on very high settings. Preview the result and compare it to your original before publishing."
  },
  {
    "q": "Can I convert many images to WebP at once?",
    "a": "The JPG to WebP tool converts one JPG or PNG at a time. For batches, PNG to JPG and JPG to PNG accept up to 20 images and return a ZIP, and Compress Image can produce WebP output as well."
  },
  {
    "q": "Which format is best for screenshots with text?",
    "a": "PNG is usually best because lossless encoding keeps small text and sharp edges clean. A high-quality WebP can also work, but lossy JPG tends to blur text edges, so avoid it for interface captures."
  },
  {
    "q": "Are my images uploaded when I convert them?",
    "a": "These converters run in your browser, so the conversion happens on your device rather than on a server. Use a current browser for best results, because decoding and encoding support depends on it."
  }
],
  },

  // ── 5 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-remove-background-from-image-free',
    title: 'How to Remove a Background from an Image for Free',
    metaTitle: 'How to Remove Background from an Image for Free',
    metaDescription: 'Remove a background from any image for free using AI — no Photoshop needed. Step-by-step guide with tips for people, products, and logos.',
    excerpt: 'You can remove a background from an image for free in seconds using AI — no Photoshop, no skill required. This guide shows how it works and how to get the best results.',
    category: 'Image Guide',
    readTime: '4 min read',
    datePublished: '2025-03-20',
    dateModified: '2025-03-20',
    relatedTool: 'remove-background',
    relatedTools: ['compress-image', 'png-to-jpg', 'resize-image'],
    keywords: ['remove background from image', 'remove image background free', 'background remover', 'how to remove background from image', 'ai background removal'],
    sections: [
      {
        paragraphs: [
          'To remove a background from an image for free, you no longer need Photoshop or any technical skills. AI-powered background removal does it in about 2 seconds — automatically, in your browser, completely free. Here is how it works, what types of images it handles best, and how to get a clean result every time.',
        ],
      },
      {
        heading: 'How to Remove a Background from an Image — Step by Step',
        steps: [
          'Open the Remove Background tool and click "Select File" or drag and drop your image.',
          'The AI automatically detects the subject — person, product, animal, or object — and removes the background.',
          'Preview the result. The transparent area shows as a checkered pattern — this is normal and will not appear in the final file.',
          'Download the image as a transparent PNG. The subject now has no background and can be placed on any colour or image.',
        ],
      },
      {
        heading: 'How AI Background Removal Works',
        paragraphs: [
          'The tool uses a segmentation neural network — a type of AI trained on millions of images to identify subjects and distinguish them from backgrounds. When you upload a photo, the AI generates a precise mask around the subject, then removes everything outside that mask.',
          'The output is a PNG file with a transparent background. PNG is the only common format that supports transparency, which is why the result is always a PNG regardless of your input format.',
        ],
      },
      {
        heading: 'What Images Work Best',
        paragraphs: [
          'Background removal accuracy depends on contrast between the subject and the background:',
        ],
        bullets: [
          'Portraits against plain or blurred backgrounds → near-perfect results.',
          'Product photos on white or light grey backgrounds → excellent accuracy.',
          'Animals with clear outlines → good results.',
          'Logos and simple graphics → very good, clean edges.',
          'Fine hair detail against a busy background → good but may need manual refinement.',
          'Transparent objects (glasses, bottles) → AI handles these but edges may not be perfect.',
          'Subject with same colour as background → most difficult; results may need cleanup.',
        ],
        tip: 'For e-commerce product photography, shoot against a white or light grey background. It dramatically improves AI accuracy and gives you a clean cut-out every time.',
      },
      {
        heading: 'What to Do with the Transparent PNG',
        bullets: [
          'Place on a different background — drag the PNG into Canva, PowerPoint, Google Slides, or Figma and it sits cleanly on any colour or image.',
          'Create a white background version — open the PNG in any image editor, add a white layer below, and save as JPG. Required for Amazon and most e-commerce platforms.',
          'Combine with another photo — paste the cut-out subject onto a scene or studio background.',
          'Use directly on a website — transparent PNGs display cleanly on any page background colour without a white box around them.',
        ],
      },
      {
        heading: 'When AI Accuracy is Not Enough',
        paragraphs: [
          'For commercial product photography or editorial images where edges need to be pixel-perfect, use the AI result as a starting point and refine manually in Photoshop or Affinity Photo. The AI handles 90% of the work — the manual step is just cleaning up fine edges.',
          'For most everyday purposes — profile photos, presentations, social media — the AI result is ready to use immediately.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I remove a background from an image for free?',
        a: 'Open the Remove Background tool, upload your image, and the AI removes the background automatically in seconds. It is completely free with no registration and no file upload to an external server.',
      },
      {
        q: 'What format is the output after background removal?',
        a: 'The output is always a PNG file. PNG is the only common image format that supports transparency, so the removed background areas become transparent (not white) in the PNG output.',
      },
      {
        q: 'Does background removal work on photos with hair?',
        a: 'Yes, with varying accuracy. Fine hair detail against a plain background is handled well. Complex hair against a busy background may have some imperfect edges. For professional results, use the AI output as a base and refine manually.',
      },
      {
        q: 'Is background removal really free — no limits?',
        a: 'Yes. The tool is completely free with no usage limits and no watermarks. Process as many images as you need.',
      },
      {
        q: 'How do I put the subject on a white background after removing the original?',
        a: 'Download the transparent PNG, then open it in Canva, PowerPoint, Google Slides, or any image editor. Add a white background layer below the PNG image and export as JPG. This is the format required by Amazon, Etsy, and most e-commerce platforms.',
      },
    ],
  },

  // ── 6 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-protect-pdf-with-password',
    title: 'How to Add a Password to a PDF File',
    metaTitle: 'How to Add a Password to a PDF File — Free',
    metaDescription: 'Add a password to any PDF file free, in your browser. Learn how PDF encryption works, how to choose a strong password, and how to share safely.',
    excerpt: 'Adding a password to a PDF takes 10 seconds and ensures only the intended recipient can open it. This guide covers how to protect a PDF, what the encryption covers, and how to share it safely.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2025-03-10',
    dateModified: '2025-03-10',
    relatedTool: 'protect-pdf',
    relatedTools: ['unlock-pdf', 'sign-pdf', 'add-watermark-pdf'],
    keywords: ['add password to pdf', 'protect pdf', 'password protect pdf free', 'encrypt pdf online', 'how to protect pdf'],
    sections: [
      {
        paragraphs: [
          'To add a password to a PDF file for free, you can do it directly in your browser — no software to install, and no registration. The encryption runs entirely in your browser, so the file and password never leave your device. Password-protecting a PDF encrypts it so that only someone with the correct password can open and read the document. If you are sharing contracts, financial records, medical files, or personal identification, this is an essential step.',
        ],
      },
      {
        heading: 'What PDF Password Protection Actually Does',
        paragraphs: [
          'Adding an open password encrypts the entire PDF. Anyone who receives the file and tries to open it sees a password prompt. Without the correct password, the content is completely unreadable — the encryption makes the file useless to anyone who intercepts it.',
          'This is different from a permissions password, which restricts actions like printing or copying text but does not prevent the file from being opened. The Protect PDF tool sets the open password — the one that locks the file completely.',
        ],
      },
      {
        heading: 'How to Password-Protect a PDF — Step by Step',
        steps: [
          'Open the Protect PDF tool and click "Select File" or drag your PDF into the upload area.',
          'Enter your chosen password in the password field.',
          'Confirm the password in the second field to prevent typos.',
          'Click "Protect PDF" and download your encrypted PDF.',
          'Test the result immediately: try opening the downloaded PDF — you should be prompted for the password.',
        ],
        tip: 'Always test the protected file before sending it. If you enter the wrong password during protection, the file will be unrecoverable.',
      },
      {
        heading: 'How to Choose a Strong PDF Password',
        paragraphs: [
          'A weak password defeats the purpose of encryption. Short or predictable passwords can be guessed or cracked quickly.',
        ],
        bullets: [
          'Use at least 12 characters — longer is always stronger.',
          'Mix uppercase, lowercase, numbers, and symbols.',
          'Avoid your name, the document title, "1234," or anything guessable.',
          'Use a password manager (Bitwarden, 1Password, or the built-in one in Chrome/Safari) to generate and store a random password.',
          'Never use the same password for multiple protected PDFs.',
        ],
      },
      {
        heading: 'How to Share a Password-Protected PDF Safely',
        paragraphs: [
          'Sending the password in the same email as the protected PDF completely negates the protection — if the email is intercepted, the attacker has both.',
        ],
        bullets: [
          'Send the PDF by email first.',
          'Share the password separately via text message, phone call, WhatsApp, or Signal.',
          'Never write the password in the email subject line or body.',
          'For team document sharing, use a platform with built-in access controls (SharePoint, Google Workspace, Dropbox Business) instead of per-file passwords.',
        ],
      },
      {
        heading: 'What Happens If You Forget the Password?',
        paragraphs: [
          'There is no password recovery for an encrypted PDF. If you lose the password, the file cannot be opened — not even by us. This is by design: strong encryption means no back door.',
          'Always store the password in a password manager before sending the protected PDF. If you need to remove the password later (because you know it), use the Unlock PDF tool.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I add a password to a PDF for free?',
        a: 'Use the Protect PDF tool on this site. Upload your PDF, enter a password, confirm it, and download the protected file. It is completely free and no registration is required. The encryption is applied in your browser, so the file is never uploaded anywhere.',
      },
      {
        q: 'What type of encryption is used?',
        a: 'The tool uses AES encryption embedded via pdf-lib. For enterprise-grade or legally-certified encryption, a dedicated PDF signing service may be more appropriate.',
      },
      {
        q: 'Can I remove the password from a PDF I own?',
        a: 'Yes. Use the Unlock PDF tool. Upload the password-protected PDF, enter the correct password, and download an unlocked version that opens without a password.',
      },
      {
        q: 'Does password protection prevent printing and copying?',
        a: 'The Protect PDF tool sets an open password, which prevents the file from being opened without a password. It does not separately restrict printing or text copying. If you need to restrict those actions too, use a dedicated PDF signing application.',
      },
      {
        q: 'Is my PDF file sent to a server when I protect it?',
        a: 'No. The Protect PDF tool encrypts the file with AES-256 entirely in your browser. Your PDF and password never leave your device, so it is safe to use for confidential documents.',
      },
    ],
  },

  // ── 7 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'compress-images-for-web-without-losing-quality',
    title: "How to Compress Images for the Web and Check Quality",
    metaTitle: "How to Compress Images for the Web: Quality Checks",
    metaDescription: "Reduce JPG, PNG or WebP file sizes with practical quality checks. Understand resizing, compression settings and why file-size savings vary.",
    excerpt: "Compression trades storage and detail differently for each format. Compare the downloaded image instead of relying on a promised saving percentage.",
    category: 'Image Guide',
    readTime: "3 min read",
    datePublished: '2025-02-20',
    dateModified: "2026-09-29",
    relatedTool: 'compress-image',
    relatedTools: ['resize-image', 'image-to-webp', 'bulk-image-compressor'],
    keywords: ['compress image', 'compress images without losing quality', 'reduce image file size', 'image compressor online free', 'how to compress images'],
    sections: [
  {
    "heading": "Check the dimensions first",
    "paragraphs": [
      "An image can be too large in pixels as well as bytes. The current Compress Image tool caps the longest side at 1920 pixels, so it can resize a larger source. Keep the original for printing, archiving or any workflow that needs full resolution."
    ]
  },
  {
    "heading": "Compress one image",
    "paragraphs": [],
    "steps": [
      "Select one JPG, PNG or WebP file within the 50 MB picker limit.",
      "Set the quality slider. The default is 80%; this is an encoder setting, not a measured percentage of preserved detail.",
      "Click Compress Image and compare the displayed file sizes.",
      "Download and inspect the image, especially small text, gradients and edges."
    ]
  },
  {
    "heading": "What the quality setting means",
    "paragraphs": [
      "The tool uses browser-image-compression with the input MIME type and an initial quality value. Results differ between formats and browser encoders; PNG does not behave like lossy JPEG. The single-image tool targets at most 10 MB, but that is not a guarantee for every input or device."
    ]
  },
  {
    "heading": "When the output is still too large",
    "paragraphs": [
      "Reduce dimensions to the size actually needed, choose an appropriate format, or try a lower quality setting where supported. For multiple files, use Bulk Image Compressor, which has its own size settings. Do not repeatedly recompress the same JPEG when you still have the original."
    ]
  },
  {
    "heading": "Make a useful comparison",
    "paragraphs": [
      "View the original and export at the intended display size. Compare file size and dimensions together: a smaller export may also contain fewer pixels. There is no universal 80% saving and no promise of zero visible change."
    ]
  }
],
    faqs: [
  {
    "q": "Will this keep my original dimensions?",
    "a": "Images with a longest side above 1920 pixels may be resized by this tool."
  },
  {
    "q": "Does compression upload my image?",
    "a": "This tool processes the selected file in your browser."
  },
  {
    "q": "Can I compress without any quality loss?",
    "a": "It depends on the format and settings. JPEG and lossy WebP can lose detail; always keep and compare the original."
  }
],
  },

  // ── 8 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'ocr-pdf-extract-text-from-scanned-documents',
    title: 'How to Extract Text from Scanned PDFs Using OCR',
    metaTitle: 'How to Extract Text from Scanned PDFs Using OCR',
    metaDescription: 'Extract text from scanned PDFs free with OCR — no software needed. How OCR works, what affects accuracy, and how to get the best results.',
    excerpt: 'Scanned PDFs store text as images — you cannot select, search, or copy it. OCR technology converts that image-text back into real, editable characters. Here is how.',
    category: 'PDF Guide',
    readTime: '5 min read',
    datePublished: '2025-02-10',
    dateModified: '2025-02-10',
    relatedTool: 'ocr-pdf',
    relatedTools: ['pdf-to-word', 'compress-pdf', 'split-pdf'],
    keywords: ['ocr pdf', 'extract text from pdf', 'scan pdf to text', 'pdf ocr online free', 'scanned pdf to text'],
    sections: [
      {
        paragraphs: [
          'To extract text from a scanned PDF, you need OCR — Optical Character Recognition. When you scan a paper document to PDF, the result is a photograph stored inside a PDF container. The text is not real text; it is just pixels shaped like letters. You cannot select it, search it, or copy it. OCR analyses that image and converts it into actual editable text, completely free, in your browser.',
        ],
      },
      {
        heading: 'How to Extract Text from a Scanned PDF — Step by Step',
        steps: [
          'Open the OCR PDF tool and upload your scanned PDF.',
          'Select the language of the document from the dropdown — this significantly improves recognition accuracy.',
          'Click "Extract Text." The tool renders each page and runs OCR on it.',
          'Review the extracted text displayed on screen. Look for common OCR errors: 0/O, 1/l, rn/m substitutions.',
          'Click "Copy" to paste the text elsewhere, or "Download" to save it as a .txt file.',
        ],
      },
      {
        heading: 'How OCR Works',
        paragraphs: [
          'OCR software analyses a scanned image pixel by pixel. It identifies shapes that correspond to characters, compares them against a database of known letter forms, and outputs the most probable text sequence. Modern OCR tools — including the Tesseract.js engine used in this tool — use neural networks trained on millions of document images for high accuracy.',
          'The OCR PDF tool renders each PDF page as a high-resolution image, then runs Tesseract.js on each page. Everything happens locally in your browser — your scanned PDF is never uploaded to any server.',
        ],
      },
      {
        heading: 'What Affects OCR Accuracy',
        paragraphs: [
          'The quality of the extracted text depends heavily on the quality of the original scan:',
        ],
        bullets: [
          'Resolution: 200 DPI is the minimum for good results; 300 DPI is recommended. Below 150 DPI, characters are too small to recognise reliably.',
          'Contrast: text should be dark on a light background. Faded, coloured, or low-contrast pages significantly reduce accuracy.',
          'Page alignment: a page tilted even 5–10 degrees reduces accuracy noticeably. Use your scanner\'s auto-straighten feature if available.',
          'Font style: clean serif and sans-serif fonts recognise very accurately. Decorative fonts, handwriting, and script fonts are more difficult.',
          'Page condition: crumpled, torn, or water-damaged pages produce more errors.',
        ],
        tip: 'If your scan quality is poor, increase the contrast to near-maximum in an image editor before running OCR. This single step can dramatically improve results on faded or washed-out documents.',
      },
      {
        heading: 'OCR vs. PDF to Word — Which Should You Use?',
        paragraphs: [
          'Both tools extract text from scanned PDFs, but they serve different purposes:',
        ],
        bullets: [
          'OCR PDF → extracts raw text only. Fast, simple. Use when you need to copy specific text, numbers, or names from a scanned page.',
          'PDF to Word → extracts text and attempts to preserve document structure (headings, paragraphs, tables). Use when you need a fully formatted, editable document.',
          'For quick copying: OCR PDF is faster. For full document editing: PDF to Word gives better structure.',
        ],
      },
      {
        heading: 'Supported Languages',
        paragraphs: [
          'The OCR PDF tool supports English, Spanish, French, German, and Simplified Chinese. Always select the correct language from the dropdown before extracting — using the wrong language model significantly degrades accuracy.',
        ],
      },
      {
        heading: 'Tips for Better OCR Results',
        bullets: [
          'Scan at 300 DPI minimum — this is the most impactful single improvement you can make.',
          'Scan in grayscale or black-and-white for text documents (colour scans are larger and sometimes lower contrast).',
          'Flatten the document before scanning — curved or bent pages at the edges of a book reduce edge accuracy.',
          'After extraction, use Find & Replace in Word to check for common substitutions: search for "1" (numeral) to find "l" (letter), and vice versa.',
          'For multi-column documents, OCR may merge columns incorrectly. Manually check the reading order of extracted text.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I extract text from a scanned PDF for free?',
        a: 'Open the OCR PDF tool, upload your scanned PDF, select the document language, and click "Extract Text." The text is extracted and displayed instantly. Download as a .txt file or copy directly. It is completely free.',
      },
      {
        q: 'Why can\'t I select text in my PDF?',
        a: 'If you cannot select text in a PDF, it is a scanned PDF — the pages are images, not searchable text. OCR converts those images back into selectable, editable text.',
      },
      {
        q: 'How accurate is OCR on scanned documents?',
        a: 'On clean, high-resolution scans (300 DPI, good contrast), accuracy is typically 95–99% for standard fonts. On poor-quality scans, accuracy drops. Always proofread extracted text, especially numbers, names, and technical terms.',
      },
      {
        q: 'Which languages does the OCR tool support?',
        a: 'The tool supports English, Spanish, French, German, and Simplified Chinese. Select the correct language from the dropdown for best results.',
      },
      {
        q: 'Is my scanned PDF uploaded to a server for OCR?',
        a: 'No. OCR processing runs entirely in your browser using Tesseract.js and PDF.js. Your scanned document never leaves your device.',
      },
    ],
  },

  // ── 9 ──────────────────────────────────────────────────────────────────────
  {
    slug: 'heic-to-jpg-convert-iphone-photos',
    title: "How to Convert HEIC to JPG on Mac, Windows, or Online",
    metaTitle: "How to Convert HEIC to JPG on Mac, Windows, or Online",
    metaDescription: "Convert HEIC to JPG on a Mac with Preview, or use a free browser converter on Windows or mobile. Keep your originals and check the exported JPGs.",
    excerpt: "A JPG copy is easier to share with software that cannot decode your HEIC photo. Convert the actual file, then check the result before discarding anything.",
    category: 'Image Guide',
    readTime: "3 min read",
    datePublished: '2025-01-25',
    dateModified: "2026-12-07",
    relatedTool: 'heic-to-jpg',
    relatedTools: ['compress-image', 'png-to-jpg', 'resize-image'],
    keywords: ['heic to jpg', 'convert heic to jpg', 'iphone heic to jpg', 'heic converter free', 'how to convert heic to jpg'],
    sections: [
  {
    "heading": "Use the original HEIC file",
    "paragraphs": [
      "A file extension is only a label. Renaming photo.heic to photo.jpg does not convert its contents. Transfer or save the original .heic or .heif file, then choose it in the converter. Some sharing apps already create a JPG copy, so check which file you have before converting."
    ]
  },
  {
      "heading": "Convert HEIC to JPG on a Mac with Preview",
    "paragraphs": [
      "For a single photo, use the Preview app included with macOS. Export a new JPEG rather than renaming the HEIC file."
    ],
    "steps": [
      "In Finder, open the .heic file in Preview. If it opens in another app, Control-click the file and choose Open With, then Preview.",
      "Choose File > Export. In the Format menu, choose JPEG and adjust Quality if you need a smaller copy.",
      "Save the JPG with a new name or in a separate folder, then reopen it to check orientation and detail. Keep the HEIC original."
    ]
  },
  {
    "heading": "Convert HEIC to JPG for free in a browser",
    "paragraphs": [],
    "steps": [
      "Open HEIC to JPG in a current browser on your computer or phone.",
      "Select one .heic or .heif file, or choose up to 20 at a time. Each file can be up to 50 MB.",
      "Click Convert to JPG and keep the tab open while decoding runs.",
      "Download the JPG for a single photo, or a ZIP for multiple photos. Open the results and check their orientation, color and detail."
    ]
  },
  {
    "heading": "Using a Windows computer",
    "paragraphs": [
      "If your usual photo viewer cannot open HEIC, the browser converter offers another workflow. Select the original photo from your computer and download the JPG. You do not need to install a separate desktop converter for this path, although unsupported encodings can still fail."
    ]
  },
  {
    "heading": "Quality, metadata and multiple images",
    "paragraphs": [
      "This converter exports JPEG at a quality setting of 92%. JPEG is lossy, so the output is not identical to the original. Do not rely on preservation of EXIF, HDR information or camera metadata. A batch can convert multiple separate photo files. If one HEIC file contains multiple images, the tool only converts the first. It does not export a Live Photo video."
    ]
  },
  {
    "heading": "If conversion fails",
    "paragraphs": [
      "Try a smaller original file in a current desktop browser with other heavy tabs closed. The file may be damaged or use an unsupported encoding. Keep the HEIC original and use a trusted local photo application if the browser cannot decode it."
    ]
  }
],
    faqs: [
  {
    "q": "Can I batch convert HEIC to JPG?",
    "a": "Yes. The browser converter accepts up to 20 HEIC or HEIF files, up to 50 MB each, and downloads multiple JPGs together in a ZIP."
  },
  {
    "q": "Are my photos uploaded?",
    "a": "The conversion library runs in the browser; the selected photo is not sent to a conversion server."
  },
  {
    "q": "Should I delete the original?",
    "a": "Keep it if original quality, metadata or future editing matter. Review the JPG before replacing any files."
  }
],
  },

  // ── 10 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-sign-pdf-online-free',
    title: 'How to Sign a PDF Online for Free',
    metaTitle: 'How to Sign a PDF Online for Free (E-Signatures)',
    metaDescription: 'Sign a PDF online for free — draw, type, or upload your signature in your browser. No software, no account, no watermark. Step-by-step guide.',
    excerpt: 'You can add a legally valid signature to a PDF in under a minute, free, in your browser. This guide covers drawn vs typed signatures, legal validity, and how to sign without any software.',
    category: 'PDF Guide',
    readTime: '5 min read',
    datePublished: '2026-06-13',
    dateModified: '2026-06-13',
    relatedTool: 'sign-pdf',
    relatedTools: ['protect-pdf', 'flatten-pdf', 'add-watermark-pdf'],
    keywords: ['sign pdf online free', 'how to sign a pdf', 'electronic signature pdf', 'pdf signature tool', 'esign pdf online'],
    sections: [
      {
        paragraphs: [
          'To sign a PDF online for free, you do not need Adobe Acrobat, DocuSign, or any paid software. You can add your signature directly in your browser — draw it with your mouse or finger, type your name in a signature-style font, or upload a photo of your handwritten signature. The whole process takes under a minute, your document stays on your device, and the signed PDF is ready to download and send straight away.',
        ],
      },
      {
        heading: 'What Counts as a Valid Electronic Signature?',
        paragraphs: [
          'An electronic signature is any electronic mark that shows a person\'s intent to agree to a document. That includes a typed name in a script font, a signature drawn with a mouse or touchscreen, or a scanned image of a handwritten signature pasted onto the page. None of these require special hardware or paid software — they just need to be clearly tied to the signer and applied to the final document.',
          'For the vast majority of everyday documents — freelance contracts, NDAs, lease agreements, permission slips, invoices, internal HR forms — a simple electronic signature like this is perfectly sufficient and is treated the same as a handwritten signature in most jurisdictions.',
        ],
        tip: 'If you only need to confirm "I agree" on a standard business document, a typed or drawn signature is almost always enough. Save dedicated digital-certificate signing for documents that specifically require it.',
      },
      {
        heading: 'How to Sign a PDF Online — Step by Step',
        steps: [
          'Open the Sign PDF tool and upload the PDF document you need to sign.',
          'Choose how to create your signature: draw it with your mouse, trackpad, or finger; type your name and pick a signature-style font; or upload an image of your existing signature.',
          'Drag the signature onto the page and resize or reposition it so it sits exactly where it needs to go.',
          'Add the date or any other required text, such as your printed name or title, next to the signature.',
          'Click "Sign PDF" to apply the signature to the document and download the signed file.',
          'Open the downloaded PDF and check that the signature, date, and any text fields appear correctly before sending it on.',
        ],
      },
      {
        heading: 'Drawn, Typed, or Uploaded — Which Signature Should You Use?',
        paragraphs: [
          'The Sign PDF tool supports three ways to create a signature, and each suits a different situation:',
        ],
        bullets: [
          'Drawn signature — use your mouse, trackpad, or a touchscreen to draw your signature freehand. This is the closest equivalent to a pen-and-paper signature and looks the most natural on the page.',
          'Typed signature — type your name and the tool renders it in a cursive, signature-style font. Fast and consistent, good for documents you sign often.',
          'Uploaded signature — take a photo or scan of your handwritten signature on paper, crop it down, and upload it. This gives you your actual signature without needing a touchscreen.',
          'For most people, a drawn signature on a laptop trackpad or phone screen takes a few seconds and looks the most authentic.',
        ],
      },
      {
        heading: 'Is a Free Online Signature Legally Binding?',
        paragraphs: [
          'In most countries, yes. In the United States, the ESIGN Act and UETA give electronic signatures the same legal status as handwritten ones for the vast majority of contracts and agreements. In the EU and UK, the eIDAS regulation and UK eIDAS recognise "simple" and "advanced" electronic signatures — a typed or drawn signature on a document generally qualifies as a simple electronic signature, which is valid for most business and personal agreements.',
          'What actually makes a signature enforceable is less about the tool and more about intent and context: both parties need to clearly understand they are signing a binding document, and you should keep a copy of the signed file as your record.',
        ],
        bullets: [
          'Certain documents are excluded from simple e-signatures in most jurisdictions and require notarization, a wet-ink signature, or a qualified digital certificate — common examples include wills, certain real estate transfers, court filings, and some government immigration or tax forms.',
          'For high-value contracts where the other party may dispute signing later, consider a service that also logs an audit trail (IP address, timestamp, identity verification) in addition to the visual signature.',
          'When in doubt for an important document, check with a lawyer or the receiving organisation about what signature type they require before you sign and send.',
        ],
      },
      {
        heading: 'Tips for a Clean, Professional-Looking Signature',
        bullets: [
          'If drawing on a trackpad, slow down — fast strokes on a trackpad often come out jagged compared to a pen.',
          'If using a phone or tablet, draw with your finger or a stylus for a smoother result than a mouse.',
          'For an uploaded signature, sign on plain white paper with a dark pen, photograph it in good light, and crop tightly around the signature before uploading.',
          'Keep the signature a reasonable size — roughly the width of a printed name, not stretched across the page.',
          'Save your typed or drawn signature style and reuse the same one across documents so your signature looks consistent.',
        ],
      },
      {
        heading: 'What to Do After Signing a PDF',
        paragraphs: [
          'Once your document is signed, think about how it needs to be shared and stored. If the signed PDF contains sensitive information — a contract, financial details, personal data — use the Protect PDF tool to add a password before emailing it, so only the intended recipient can open it.',
          'If the document includes fillable form fields that you filled in alongside your signature, run it through the Flatten PDF tool afterwards. Flattening locks the form fields and signature into the page itself so nothing can be accidentally edited or removed later.',
          'If you are sending a document that should clearly be marked as a draft, a copy, or confidential, the Add Watermark to PDF tool lets you stamp that text across every page before or after signing.',
        ],
      },
      {
        heading: 'Common Situations Where You Need to Sign a PDF',
        bullets: [
          'Freelance and contractor agreements — sign and return a contract the same day without printing anything.',
          'Rental and lease agreements — landlords and tenants both sign the same PDF and email it back and forth.',
          'School and permission forms — sign consent forms, report cards, or enrollment paperwork sent home as PDFs.',
          'Invoices and quotes — add a signature to approve a quote or confirm receipt of an invoice.',
          'HR paperwork — offer letters, policy acknowledgements, and onboarding documents that need a quick signature.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I sign a PDF online for free?',
        a: 'Open the Sign PDF tool, upload your document, then draw, type, or upload your signature and drag it onto the page. Click "Sign PDF" to apply it and download the signed document. It is completely free, with no account or watermark.',
      },
      {
        q: 'Is an electronic signature the same as a digital signature?',
        a: 'Not quite. An electronic signature is any electronic mark showing intent to agree — a typed name, drawn signature, or uploaded image. A digital signature uses a cryptographic certificate to verify the signer\'s identity and detect tampering. Most everyday documents only need an electronic signature.',
      },
      {
        q: 'Can I sign a PDF on my phone?',
        a: 'Yes. Open the Sign PDF tool in your phone\'s browser, upload the PDF, and draw your signature with your finger directly on the screen. The signed PDF downloads to your phone just as it would on a desktop.',
      },
      {
        q: 'Does signing a PDF online cost anything?',
        a: 'No. The Sign PDF tool is free with no sign-up, no per-document limits, and no watermark added to your file.',
      },
      {
        q: 'Will the other party know I signed it electronically?',
        a: 'Yes — an electronic signature looks like a signature on the page, the same as a scanned wet-ink signature would. There is no hidden indicator that distinguishes it, though some signing services add a visible timestamp if you choose to include one.',
      },
      {
        q: 'Can I sign a PDF that has fillable form fields?',
        a: 'Yes. Fill in the form fields first, then add your signature on top using the Sign PDF tool. Afterwards, use the Flatten PDF tool to lock the completed form and signature so the fields cannot be edited later.',
      },
    ],
  },

  // ── 11 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-remove-password-from-pdf',
    title: 'How to Remove a Password from a PDF You Own',
    metaTitle: 'Remove a Password from a PDF Online for Free (2026)',
    metaDescription: 'Remove a password from a PDF you own in seconds — free, no software, no sign-up. Unlocking runs in your browser, so the file never leaves your device.',
    excerpt: 'If a PDF keeps asking for a password you already know, you can strip that password out permanently in under a minute — for free, in your browser. Here is exactly how, plus what to do if the password is for opening vs. for restricting printing and editing.',
    category: 'PDF Guide',
    readTime: '5 min read',
    datePublished: '2026-06-15',
    dateModified: '2026-06-15',
    relatedTool: 'unlock-pdf',
    relatedTools: ['protect-pdf', 'merge-pdf', 'compress-pdf'],
    keywords: ['remove password from pdf', 'unlock pdf online free', 'pdf password remover', 'how to unlock a pdf', 'remove pdf password free'],
    sections: [
      {
        paragraphs: [
          'If you have a PDF that asks for a password every time you open it — and you already know that password — you can remove it permanently in under a minute. This is extremely common with bank statements, payroll documents, insurance policies, and scanned forms that come password-protected by default. Once the password is removed, the file opens instantly for you and for anyone else you share it with, with no quality loss and no change to the content. This guide covers exactly how to do it for free in your browser, plus the difference between an "open" password and a "permissions" password, and what to do afterward.',
        ],
      },
      {
        heading: 'Before You Start: What You Need',
        paragraphs: [
          'To remove a password from a PDF, you need to know the current password. The Unlock PDF tool removes the encryption that requires a password to open the file — it does not crack, guess, or bypass an unknown password. If you do not know the password, the tool cannot help; you will need to contact whoever created or sent you the file (your bank, employer, accountant, or the document\'s author) to get it.',
          'This distinction matters: removing a password from a document you own — or have a legitimate right to access — is a normal, everyday convenience step. It is not the same as trying to open someone else\'s protected files without permission.',
        ],
        tip: 'Keep the password handy until the unlock step is done — you only need it once. After that, the new copy of the file opens with no password at all.',
      },
      {
        heading: 'How to Remove a Password from a PDF — Step by Step',
        steps: [
          'Open the Unlock PDF tool and click "Select File" or drag your password-protected PDF into the upload area.',
          'When prompted, type in the document\'s current password exactly as it was given to you.',
          'Click "Unlock PDF." Your browser removes the encryption on your device and creates an unlocked copy. Nothing is uploaded.',
          'Download the unlocked PDF. It opens immediately, with no password prompt, in any PDF viewer.',
          'Open the downloaded file once to confirm it opens without a password and that all pages and content look correct.',
        ],
      },
      {
        heading: 'Open Password vs. Permissions Password — What\'s the Difference?',
        paragraphs: [
          'PDF password protection actually comes in two different forms, and it helps to know which one you are dealing with:',
        ],
        bullets: [
          'Open password (also called a "user" password) — required just to view the document at all. If you do not enter it, the PDF will not open in any viewer. This is the type the Unlock PDF tool removes, and it is by far the most common type you will encounter on bank statements, payslips, and scanned documents.',
          'Permissions password (also called an "owner" password) — the document opens normally without a password, but certain actions are restricted, such as printing, copying text, editing, or adding comments. You will often notice this when copy-paste is greyed out or printing is disabled in your PDF viewer.',
        ],
        tip: 'If your PDF opens fine but you cannot copy text, print it, or edit it, that is a permissions restriction — not an open password. Removing it usually means recreating the PDF (for example, by printing it to a new PDF) rather than "unlocking" it.',
      },
      {
        heading: 'Why Are PDFs Password-Protected in the First Place?',
        paragraphs: [
          'Many organisations automatically password-protect PDFs that contain personal or financial information, often using a predictable password like part of your date of birth, account number, or postcode. This adds a layer of protection if the file is intercepted in transit — for example, in an email attachment — but it becomes pure friction once the file is safely on your own device.',
        ],
        bullets: [
          'Bank and credit card statements emailed monthly — usually locked with part of your account number or date of birth.',
          'Payslips and HR documents sent by employers, often locked with an employee ID or national insurance/social security number.',
          'Utility bills, insurance documents, and tax forms from companies that batch-generate protected PDFs by default.',
          'Scanned documents from an accountant, lawyer, or government office, locked before being emailed.',
        ],
      },
      {
        heading: 'Common Reasons to Remove a PDF Password',
        bullets: [
          'You receive the same type of statement every month and re-entering the password every time is tedious.',
          'You want to combine several statements into one file using Merge PDF — most merge tools cannot open password-protected files, so they need to be unlocked first.',
          'You are archiving documents into a personal records folder and want quick access without typing a password each time.',
          'You need to forward the document to your accountant, a mortgage broker, or another trusted party, and want to send a version that opens without friction.',
          'You are compressing a large scanned PDF and the compression tool cannot process an encrypted file.',
        ],
      },
      {
        heading: 'Is It Legal and Safe to Remove a PDF Password?',
        paragraphs: [
          'Removing a password from a PDF that you own, or that was sent to you for your own use, is completely normal and legal in virtually every situation — it is no different from removing a sticky note with a PIN on it once you have memorised the number. The password existed to control access in transit, not to permanently restrict what you, the rightful recipient, can do with your own copy of the document.',
          'The line to be aware of is using password-removal tools to access documents that belong to someone else and that you do not have permission to open — for example, a colleague\'s HR file or a client\'s confidential contract. Always make sure you have the right to access and modify the document before removing any protection from it.',
          'On the privacy side, the Unlock PDF tool works entirely in your browser: the file and its password never leave your device. That matters, because the documents people unlock — bank statements, payslips, tax forms — are often the most sensitive files they own.',
        ],
      },
      {
        heading: 'What Happens to the File After Unlocking?',
        paragraphs: [
          'Unlocking a PDF only removes the encryption and password requirement — it does not change the content, layout, fonts, images, or quality in any way. Every page, table, and image looks exactly as it did before. The output is a brand-new file; your original password-protected PDF is left untouched on your device, so you always have a fallback copy if needed.',
          'The unlocked file is typically the same size as the original, sometimes slightly smaller because PDF encryption adds a small amount of overhead that is removed along with the password.',
        ],
      },
      {
        heading: 'Troubleshooting Common Issues',
        bullets: [
          '"Incorrect password" error — double-check for typos, extra spaces, or autocomplete substitutions. If your bank or employer uses a formula (like DOBDDMMYYYY), make sure you are using the exact format they specify.',
          'The file still asks for a password after unlocking — make sure you downloaded and opened the new unlocked file, not the original. Check your downloads folder for a second copy.',
          'You can open the PDF but still cannot copy or print — this is a permissions restriction, not an open password. The Unlock PDF tool addresses open passwords; for permission restrictions, try printing the document to a new PDF using your browser\'s "Print to PDF" feature.',
          'You no longer remember the password and have no way to retrieve it — contact the organisation that issued the document (bank, employer, government office) and request a re-send or a copy of the password policy.',
        ],
      },
      {
        heading: 'What to Do After Removing the Password',
        paragraphs: [
          'Once your PDF is unlocked, you can use it freely with any other tool. If you regularly receive multiple password-protected statements each month, unlock each one and then use the Merge PDF tool to combine them into a single file for your records or for your accountant.',
          'If the unlocked file is a large scanned document, run it through Compress PDF to shrink it for easier storage and emailing — encrypted PDFs often cannot be compressed directly, so unlocking first is a required step.',
          'If you still need to share the unlocked document securely — for example, emailing it to someone outside your organisation — consider using the Protect PDF tool to add a new password of your choosing. This lets you replace an awkward, system-generated password with one that is easier for both you and the recipient to remember and communicate safely.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I remove a password from a PDF for free?',
        a: 'Open the Unlock PDF tool, upload your password-protected PDF, enter the current password when prompted, and click "Unlock PDF." Your browser removes the encryption and gives you a new, password-free file to download. It is free, and the file never leaves your device.',
      },
      {
        q: 'Do I need to know the current password to remove it?',
        a: 'Yes. The Unlock PDF tool removes encryption from a file you can already open — it does not crack or guess unknown passwords. If you do not know the password, contact whoever sent or created the document to request it.',
      },
      {
        q: 'Is it safe to remove a PDF password using an online tool?',
        a: 'Yes. The protection is removed entirely in your browser, so the file and password are never uploaded to a server. That makes it suitable for sensitive documents like bank statements or payslips.',
      },
      {
        q: 'Can I remove a password from a PDF on my phone?',
        a: 'Yes. Open the Unlock PDF tool in your phone\'s browser, select the PDF from your device storage, enter the password, and download the unlocked file. The process is identical to using it on a desktop.',
      },
      {
        q: 'What is the difference between removing a password and removing print/copy restrictions?',
        a: 'A PDF "open" password locks the document until you enter it — the Unlock PDF tool removes this. "Permissions" restrictions (disabled printing, copying, or editing) are a separate setting that does not require a password to view the file. These are typically removed by printing the document to a new PDF rather than by unlocking.',
      },
      {
        q: 'Will removing the password change the content or quality of my PDF?',
        a: 'No. Unlocking only removes the encryption layer. All text, images, formatting, and page order remain exactly the same. Your original protected file is also left unchanged — the unlocked version is a separate, new file.',
      },
    ],
  },

  // ── 12 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'best-free-pdf-tools-online',
    title: 'The 10 Best Free PDF Tools Online in 2026',
    metaTitle: 'Best Free PDF Tools Online in 2026 — No Sign-Up Needed',
    metaDescription: 'The 10 best free PDF tools online for merging, compressing, converting, and signing PDFs in 2026 — no sign-up, no watermark, no install.',
    excerpt: 'Most people only need a handful of PDF tools, but most sites bury them behind email walls, watermarks, or page limits. Here are the 10 best free PDF tools online in 2026, what each one is actually for, and how to use them.',
    category: 'PDF Guide',
    readTime: '7 min read',
    datePublished: '2026-06-18',
    dateModified: '2026-06-18',
    relatedTool: 'merge-pdf',
    relatedTools: ['compress-pdf', 'split-pdf', 'pdf-to-word'],
    keywords: ['best free pdf tools online', 'free pdf tools', 'best pdf editor free', 'free pdf converter online', 'pdf tools no sign up'],
    sections: [
      {
        paragraphs: [
          'Almost everyone runs into the same handful of PDF problems: a file too large to email, a document that needs combining with three others, a scanned form that needs converting to Word, a contract that needs a signature. You do not need a paid subscription or a desktop app installed for any of this. Below are the 10 best free PDF tools online in 2026 — what each one actually does, when to reach for it, and how to use one from start to finish in under a minute.',
        ],
      },
      {
        heading: 'What Makes a Free PDF Tool Actually Good',
        paragraphs: [
          'Not all "free" PDF tools are equal. Many online converters cap you at a handful of files per day, stamp a watermark across your output, or require an email address before you can download anything. Before relying on any free tool, it is worth checking for a few specific things:',
        ],
        bullets: [
          'No file uploads to a server — the best tools process your document directly in your browser using JavaScript, so your file never leaves your device. This matters most for contracts, financial records, and anything personal.',
          'No forced account creation — a genuinely free tool lets you upload, process, and download without an email address or login.',
          'No watermark on the output — some "free" tiers stamp a logo across every page unless you upgrade. Check this before you commit to a tool for anything you plan to share professionally.',
          'No artificial file size or daily-use limits — browser-based tools are limited by your device memory, not an arbitrary quota the company set to push you toward a paid plan.',
        ],
        tip: 'A quick test: open your browser\'s network/dev tools while using a PDF tool. If you see no upload request firing when you select a file, the processing is happening locally — your document never left your computer.',
      },
      {
        heading: 'How to Use a Free Online PDF Tool — Step by Step',
        steps: [
          'Pick the tool that matches your task — for example, Merge PDF if you need to combine multiple files into one.',
          'Open the tool and click "Select Files" or drag your PDF(s) directly into the upload area.',
          'Adjust any options the tool offers — for Merge PDF, that means checking the file order and dragging to rearrange if needed.',
          'Click the action button (e.g. "Merge PDFs") and let the tool process your file. For browser-based tools this typically takes a few seconds.',
          'Download the result and open it once to confirm everything looks correct before sending it on.',
        ],
      },
      {
        heading: 'The 10 Best Free PDF Tools for Common Tasks',
        paragraphs: [
          'Here are the ten PDF tools that cover the vast majority of everyday document tasks, free with no sign-up:',
        ],
        bullets: [
          'Merge PDF — combine multiple PDFs (a CV, cover letter, and portfolio; or several invoices) into a single document in the order you choose.',
          'Compress PDF — shrink an oversized PDF for email or upload portals without visibly affecting quality. Pick Medium for the best balance of size and clarity.',
          'Split PDF — break a long PDF into separate files by page range, or pull out individual pages you need.',
          'PDF to Word — convert a PDF into an editable .docx file. Works best on text-based PDFs; scanned documents need OCR first.',
          'Word to PDF — go the other direction, turning a finished Word document into a PDF that looks identical on every device.',
          'JPG to PDF — turn one or more photos or scanned images into a single PDF document, useful for submitting scanned forms or receipts.',
          'PDF to JPG — extract each page of a PDF as a standalone image, handy for pulling a single page out to share or post.',
          'Protect PDF — add a password so only someone with the correct password can open the file, essential before emailing sensitive documents.',
          'Unlock PDF — remove a password from a PDF you already have access to, so you stop re-typing it every time you open the file.',
          'Sign PDF — draw, type, or upload a signature and place it on a contract or form without printing anything.',
        ],
      },
      {
        heading: 'Free vs. Paid PDF Software — What You Actually Lose',
        paragraphs: [
          'Paid PDF suites add real value for specific, heavier workflows: batch processing hundreds of files automatically, advanced redaction, legally certified digital signatures with audit trails, or deep integration with document management systems. If you are running a law firm\'s document pipeline or processing thousands of invoices a month, that is worth paying for.',
          'For the everyday tasks most people actually have — merging a few files, shrinking one for email, signing a single contract, converting a document for a form submission — a free browser-based tool does exactly the same job with zero functional difference in the result. The PDF you download from a free merge tool is not a "lesser" PDF; it is a complete, standard PDF file indistinguishable from one produced by paid software.',
        ],
      },
      {
        heading: 'Why Browser-Based Processing Matters for Privacy',
        paragraphs: [
          'Many free PDF "tools" online are actually just a thin upload form in front of a server that processes your file remotely — meaning your document, even briefly, sits on someone else\'s infrastructure. For a public flyer that is irrelevant. For a signed contract, a bank statement, a medical record, or HR paperwork, it is worth knowing exactly where your file goes.',
          'Tools that run merge, split, compress, protect, and unlock operations entirely in JavaScript inside your browser never transmit your file anywhere. The processing happens on your own device using your own CPU, and the moment you close the tab, there is no copy sitting on a server anywhere. Tasks that require heavier computation — like OCR on large scanned documents or AI-based image work — sometimes need a server round-trip, but the core everyday PDF tasks generally do not.',
        ],
      },
      {
        heading: 'How to Pick the Right Tool for the Job',
        bullets: [
          'Combining documents into one file → Merge PDF.',
          'A file too large for email or an upload limit → Compress PDF.',
          'Need to pull out or remove specific pages → Split PDF or Delete PDF Pages.',
          'Need to edit the text or layout → PDF to Word, edit in your word processor, then convert back if needed.',
          'Need to approve or finalize a document → Sign PDF, then Protect PDF if it contains sensitive information before sending.',
          'A document keeps asking for a password you already know → Unlock PDF.',
        ],
        tip: 'If you are not sure which tool you need, start from what you want the end result to look like — one combined file, a smaller file, an editable file, or a signed file — and work backward from there.',
      },
      {
        heading: 'Common Mistakes When Using Free PDF Tools',
        paragraphs: [
          'A few habits separate a smooth experience from a frustrating one. Always download and check the result before closing the original tab — if something looks off, you can usually retry instantly with the source file still in memory. When merging or splitting, double-check page order before sending the final file anywhere important. And when a tool offers a compression or quality slider, start in the middle (Medium) rather than the most aggressive setting — you can always re-run at a different setting if the first result is not small enough.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best free PDF tool overall?',
        a: 'It depends on the task. Merge PDF is the most commonly needed tool for combining documents, while Compress PDF solves the most common complaint — files too large to email. Most people end up using three or four different tools depending on what they need that day.',
      },
      {
        q: 'Are free online PDF tools safe to use for sensitive documents?',
        a: 'It depends on how the tool works. Tools that process your file entirely in your browser (no upload to a server) never transmit your document anywhere, which is safe for contracts, bank statements, and other sensitive files. Tools that require uploading your file to a remote server carry more risk — check the tool\'s privacy approach before using it for anything sensitive.',
      },
      {
        q: 'Do free PDF tools add a watermark to my file?',
        a: 'Some do, especially ones that push you toward a paid tier. Tools that are genuinely free, with no upsell, do not add any watermark or branding to your output file. Always check a sample output before relying on a new tool for something you plan to send professionally.',
      },
      {
        q: 'Can I use free PDF tools without creating an account?',
        a: 'Yes, with the right tools. Browser-based PDF tools generally require no email address, no login, and no account — you upload, process, and download in one session.',
      },
      {
        q: 'Is there a limit to how many times I can use a free PDF tool?',
        a: 'Tools that process files in your browser are limited only by your device\'s memory, not by an artificial daily quota. You can merge, compress, split, or convert as many PDFs as you need without hitting a usage cap.',
      },
      {
        q: 'Which free PDF tool should I use to combine scanned documents?',
        a: 'If your scanned pages are already separate PDFs, use Merge PDF to combine them in order. If they are individual JPG or PNG images instead, use JPG to PDF first to turn them into a single PDF, then merge if you have more than one resulting file.',
      },
    ],
  },
  // ── 13 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-split-pdf-into-separate-pages',
    title: 'How to Split a PDF Into Separate Pages or Files',
    metaTitle: 'How to Split a PDF Into Separate Pages Online (Free)',
    metaDescription: 'Split a PDF into separate pages or files for free, in your browser. Step-by-step guide covering page ranges, individual pages, and quality.',
    excerpt: 'Whether you need one page pulled out or a 100-page report broken into chapters, splitting a PDF takes seconds and no software. Here is exactly how to do it, and how to choose between page ranges and individual pages.',
    category: 'PDF Guide',
    readTime: '5 min read',
    datePublished: '2026-06-22',
    dateModified: '2026-06-22',
    relatedTool: 'split-pdf',
    relatedTools: ['merge-pdf', 'extract-pdf-pages', 'delete-pdf-pages'],
    keywords: ['split pdf', 'split pdf into separate pages', 'how to split a pdf', 'split pdf online free', 'separate pdf pages'],
    sections: [
      {
        paragraphs: [
          'If you need to split a PDF into separate pages or files, you do not need Adobe Acrobat or any software installed — a browser-based tool can do it in seconds, for free, with no file uploaded to a server. Splitting comes up constantly: a long report needs breaking into chapters, a scanned batch of forms needs separating into one file per person, or you just need to pull a single page out of a much longer document. This guide covers exactly how to do it, and how to choose between splitting by page range and extracting individual pages.',
        ],
      },
      {
        heading: 'How to Split a PDF Into Separate Pages — Step by Step',
        steps: [
          'Open the Split PDF tool and click "Select File" or drag your PDF into the upload area.',
          'Preview the page count and thumbnails so you can see exactly what you are working with.',
          'Choose how to split: by page range (e.g. "1-5, 6-10, 11-15") or by extracting specific individual pages.',
          'Enter the ranges or select the pages you want, in the format the tool expects.',
          'Click "Split PDF." The tool processes the file entirely in your browser and packages the resulting files into a ZIP.',
          'Download the ZIP and open a couple of the resulting PDFs to confirm the page ranges came out as expected.',
        ],
      },
      {
        heading: 'Splitting by Page Range vs. Extracting Individual Pages',
        paragraphs: [
          'There are two different things people mean when they say "split a PDF," and picking the right one saves time:',
        ],
        bullets: [
          'Split by page range — breaks one PDF into several smaller PDFs, each containing a continuous block of pages (for example, pages 1-10 become one file, 11-20 become another). Use this when a long document needs to become several shorter, complete documents — splitting a 60-page report into three 20-page chapters, for instance.',
          'Extract individual pages — pulls out specific, possibly non-consecutive pages (for example, just pages 2, 7, and 15) into a new file. Use this when you only need a handful of pages out of a much longer document, not the whole thing split into pieces.',
        ],
        tip: 'If you are not sure which you need, ask: "Do I want the whole document broken into several complete pieces, or do I just want a few specific pages pulled out?" The first is a range split; the second is an extraction. The Extract PDF Pages tool is built specifically for the second case.',
      },
      {
        heading: 'Common Reasons to Split a PDF',
        bullets: [
          'Breaking a long report, e-book, or manual into chapters so each section can be shared or read separately.',
          'Separating a scanned batch — for example, a stack of signed forms scanned together — into one file per person or per document.',
          'Pulling a single page (an invoice, a certificate, a contract page) out of a multi-page PDF without sending the whole document.',
          'Splitting a large PDF so each part fits under an email attachment limit or an upload portal\'s file size cap.',
          'Removing a cover page, table of contents, or appendix so the main content stands as its own file.',
          'Preparing print-ready files where each chapter or section needs to be printed and bound separately.',
        ],
      },
      {
        heading: 'Does Splitting a PDF Affect Quality?',
        paragraphs: [
          'No — splitting is completely non-destructive. Each resulting file is a direct copy of the original pages, including their original resolution, fonts, embedded images, and any hyperlinks or form fields on those pages. There is no re-rendering or re-compression involved, so the output looks exactly like the corresponding pages in the source document.',
          'The original PDF is also never modified. The Split PDF tool only ever reads your file to generate new ones — your source document stays exactly as it was before you started.',
        ],
      },
      {
        heading: 'What Happens to File Size After Splitting?',
        paragraphs: [
          'Each split file is roughly proportional to the number of pages it contains — a 100-page, 10MB PDF split into ten equal chunks produces ten files of roughly 1MB each, plus a small amount of overhead per file for PDF structure data. If your goal is actually to reduce file size rather than to separate content, splitting alone will not shrink the total amount of data; run each resulting file through the Compress PDF tool afterward if individual files still need to be smaller.',
        ],
      },
      {
        heading: 'Splitting a Password-Protected PDF',
        paragraphs: [
          'If your PDF is locked with an open password, most split tools — including this one — cannot read its contents until the password is removed. Use the Unlock PDF tool first to remove the password (you will need to know it), then split the unlocked file. The split files themselves will not carry over the original password, so add a new one with the Protect PDF tool afterward if the resulting pieces still need to be secured.',
        ],
      },
      {
        heading: 'What to Do After Splitting',
        paragraphs: [
          'Once you have your separated files, a few follow-up steps are common. If you split a document into pieces but later need to recombine a subset of them — say, chapters 2 and 4 of a report — use the Merge PDF tool to stitch the relevant files back into one document in the order you choose.',
          'If you only needed a handful of non-consecutive pages rather than a full range split, the Extract PDF Pages tool is the more direct route — it produces a single new PDF containing just the pages you selected, rather than a full ZIP of every range.',
          'If some pages in the original document are no longer needed at all — a blank scan, a duplicate, an outdated cover sheet — it is often faster to use the Delete PDF Pages tool to remove them before splitting, rather than splitting first and discarding unwanted pieces afterward.',
        ],
      },
      {
        heading: 'Tips for a Clean Split',
        bullets: [
          'Check the total page count before entering ranges — an off-by-one error (entering "1-10" when you meant "1-11") is the most common mistake.',
          'For documents with a clear structure (chapters, sections, numbered forms), note down the starting page of each section before you begin so you are not counting pages on the fly.',
          'Use the thumbnail preview, if the tool offers one, to visually confirm where each section starts and ends rather than relying on the document\'s printed page numbers, which sometimes do not match the PDF\'s internal page count.',
          'Name your downloaded files descriptively right after splitting — "report-pages-1-10.pdf" is far easier to find later than the tool\'s default output name.',
          'If you need the exact same split done regularly (e.g. monthly statements split by account), keep a note of the page ranges so future splits are quick to repeat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I split a PDF into separate pages for free?',
        a: 'Open the Split PDF tool, upload your PDF, choose to split by page range or extract individual pages, and click "Split PDF." The tool processes everything in your browser and gives you a ZIP file containing the separated PDFs. It is completely free with no file size limits.',
      },
      {
        q: 'Can I split a PDF into one file per page?',
        a: 'Yes. Enter a range for every single page (or use a "split every page" option if the tool offers one) and each page will be saved as its own individual PDF file inside the downloaded ZIP.',
      },
      {
        q: 'What is the difference between splitting and extracting pages?',
        a: 'Splitting breaks a PDF into multiple complete files, typically by continuous page ranges. Extracting pulls out specific pages — consecutive or not — into a single new file. Use Split PDF for the first case and Extract PDF Pages for the second.',
      },
      {
        q: 'Will splitting a PDF reduce its quality?',
        a: 'No. Splitting copies the original pages exactly as they are, including resolution, fonts, and embedded images. There is no re-compression involved, so quality is identical to the source document.',
      },
      {
        q: 'Can I split a password-protected PDF?',
        a: 'Not directly. Use the Unlock PDF tool first to remove the open password (you need to know it), then split the unlocked file. The resulting split files will not carry the original password.',
      },
      {
        q: 'How do I recombine PDF files after splitting them?',
        a: 'Use the Merge PDF tool. Upload the split files you want back together, arrange them in the correct order, and merge them into a single PDF again.',
      },
    ],
  },

  // ── 14 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-convert-jpg-to-pdf',
    title: 'How to Convert JPG Images to PDF (Combine Multiple Photos)',
    metaTitle: 'How to Convert JPG to PDF (Combine Photos Free)',
    metaDescription: 'Convert JPG images to PDF for free, in your browser. Combine multiple photos into one PDF, control page order, and keep full image quality.',
    excerpt: 'Need to turn one photo or a whole stack of scanned pages into a single PDF? Here is exactly how to convert JPG images to PDF for free, with no software and no quality loss.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2026-06-25',
    dateModified: '2026-06-25',
    relatedTool: 'jpg-to-pdf',
    relatedTools: ['pdf-to-jpg', 'merge-pdf', 'compress-pdf'],
    keywords: ['convert jpg to pdf', 'jpg to pdf', 'how to convert jpg to pdf', 'image to pdf', 'combine images into pdf'],
    sections: [
      {
        paragraphs: [
          'If you need to convert JPG images to PDF, you do not need to install anything or sign up for an account — a browser-based tool can turn one photo, or twenty, into a single PDF in seconds. This comes up all the time: a landlord wants scanned ID pages as one file, a teacher asks for homework photos as a single PDF, or you just photographed a stack of receipts and need them in one document for expenses. This guide covers exactly how to convert JPG to PDF, how page order and quality work, and what to do with mixed file types.',
        ],
      },
      {
        heading: 'How to Convert JPG to PDF — Step by Step',
        steps: [
          'Open the JPG to PDF tool and click "Select Files" or drag your images into the upload area.',
          'Add up to 20 JPG or PNG images at once — they appear as a list in the order they were added.',
          'Check the order of your images. The first image in the list becomes the first page of the PDF, so reorder if you photographed pages out of sequence.',
          'Click "Convert to PDF." The tool processes everything in your browser — your photos are never uploaded to a server.',
          'Download the finished PDF and open it to confirm every page is right-side up and in the correct order before sending it anywhere.',
        ],
      },
      {
        heading: 'Does Converting JPG to PDF Reduce Image Quality?',
        paragraphs: [
          'No — the conversion is non-destructive. Each JPG is embedded into the PDF at its original resolution, and the PDF page is sized to match the image exactly, so nothing gets stretched, cropped, or recompressed in the process. What you see in the photo is what ends up on the page.',
          'If the resulting PDF is too large to email or upload afterward, that is a separate step — run it through the Compress PDF tool once the images are combined, rather than worrying about quality loss during the JPG-to-PDF conversion itself.',
        ],
      },
      {
        heading: 'One Image Per Page, or Multiple Images on One Page?',
        paragraphs: [
          'Most JPG to PDF tools, including this one, place each image on its own page — so 5 photos become a 5-page PDF, one image filling each page at its original size and aspect ratio. This is the standard behavior for combining scanned documents, ID photos, or receipts, since each source image is treated as a complete page.',
        ],
        tip: 'If you need several small images arranged together on a single page (like a contact sheet or a collage), convert each group to PDF separately and arrange them in an image editor first, since most browser-based converters do not support multi-image-per-page layouts.',
      },
      {
        heading: 'Common Reasons to Convert JPG to PDF',
        bullets: [
          'Combining multiple scanned or photographed pages — IDs, contracts, forms — into a single document instead of sending separate image files.',
          'Submitting photographed homework, assignments, or worksheets as one PDF for an online portal that only accepts a single file.',
          'Turning a stack of receipt photos into one PDF for expense reports or tax records.',
          'Converting a photo of a printed document into a more "official" looking, easily shareable PDF format.',
          'Archiving printed photos or certificates as searchable, easy-to-store PDF files instead of loose image files.',
          'Sending a portfolio, certificate set, or set of product photos to a client or employer as a single attachment instead of a folder of separate files.',
        ],
      },
      {
        heading: 'Converting Mixed JPG and PNG Files Together',
        paragraphs: [
          'You are not limited to a single image format — JPG and PNG files can be combined in the same conversion, in any order you like. Each image keeps its own resolution and is placed on its own page regardless of which format it started as, so a mix of phone photos (JPG) and screenshots (PNG) can go into one PDF in a single pass.',
          'This matters in practice more often than it sounds: a typical "scan this and send it to me" request ends up being a phone photo of a paper form (JPG) plus a screenshot of a confirmation email (PNG). Rather than converting each separately and merging the PDFs afterward, you can drop both formats into the same upload and get a single, correctly ordered PDF in one step.',
        ],
      },
      {
        heading: 'Privacy: Are My Photos Uploaded to a Server?',
        paragraphs: [
          'No. The conversion happens entirely inside your browser using JavaScript — your images are read, embedded into a new PDF, and assembled on your own device. Nothing is sent to a server in the process, which matters if the photos contain personal documents like ID cards, medical paperwork, bank statements, or signed contracts.',
          'Because no upload happens, there is also no waiting on a slow connection — even a folder of high-resolution phone photos converts in a second or two, since the work is limited by your device, not by a network round trip. Once you close the browser tab, no copy of your images exists anywhere outside your own computer or phone.',
        ],
      },
      {
        heading: 'Converting JPG to PDF on a Phone vs. a Computer',
        paragraphs: [
          'The process works the same way on a phone browser as it does on a desktop, which is useful since most "photo to PDF" needs start with a phone camera. On mobile, take or select your photos first, then open the tool in your mobile browser and upload directly from your camera roll — there is no need to email photos to yourself or transfer them to a computer first.',
          'On desktop, the advantage is mainly screen space: it is easier to see the full list of images and drag them into the right order before converting, which matters more once you are combining ten or more pages. For a single photo, phone or desktop makes no real difference.',
        ],
      },
      {
        heading: 'What If You Need to Go the Other Direction?',
        paragraphs: [
          'If you already have a PDF and need individual JPG images instead — for example, to post a single page on social media or attach one page to an email — use the PDF to JPG tool, which does the reverse conversion and extracts every page as its own image file.',
          'If you have several existing PDFs (not images) that need combining into one document, use the Merge PDF tool instead — JPG to PDF is specifically for converting image files into PDF pages, while Merge PDF combines PDFs that already exist.',
        ],
      },
      {
        heading: 'Tips for a Clean Result',
        bullets: [
          'Check photo orientation before converting — a sideways phone photo will produce a sideways PDF page, since the conversion does not auto-rotate images.',
          'Crop out background clutter (desk edges, fingers, shadows) before converting if the PDF is going somewhere official, like a visa or loan application.',
          'Name your image files in the order you want them to appear (e.g. "page-01.jpg", "page-02.jpg") before uploading — most tools list files in the order they are added, which usually matches alphabetical filename order.',
          'If file size matters, compress your photos first or run the finished PDF through the Compress PDF tool — a PDF built from several full-resolution phone photos can be tens of megabytes.',
          'If a recipient specifically asked for "one PDF per page" rather than one combined file, convert images one at a time instead of uploading the whole batch together.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert a JPG to PDF for free?',
        a: 'Open the JPG to PDF tool, upload one or more images, check the order, and click "Convert to PDF." The tool runs entirely in your browser and the PDF downloads immediately — no account, no email, and no watermark.',
      },
      {
        q: 'Can I combine multiple JPG images into one PDF?',
        a: 'Yes. Add up to 20 images at once and they will be combined into a single PDF, with each image becoming its own page in the order you arranged them.',
      },
      {
        q: 'Will converting JPG to PDF reduce the image quality?',
        a: 'No. Each image is embedded at its original resolution and the PDF page is sized to match, so there is no resizing, cropping, or recompression during conversion.',
      },
      {
        q: 'Can I convert PNG images to PDF the same way?',
        a: 'Yes. The JPG to PDF tool also accepts PNG files, and you can mix JPG and PNG images in the same conversion — each one becomes its own page regardless of format.',
      },
      {
        q: 'Does the PDF keep the same orientation as my photos?',
        a: 'Yes, each page matches the orientation of its source image exactly. If a photo was taken sideways, rotate it before converting since the tool does not auto-rotate images.',
      },
      {
        q: 'How do I convert a PDF back to JPG images?',
        a: 'Use the PDF to JPG tool to do the reverse — it extracts every page of a PDF as a separate JPG image, which you can download individually or as a ZIP.',
      },
      {
        q: 'Are my photos uploaded to a server when I convert them to PDF?',
        a: 'No. The conversion runs entirely in your browser using JavaScript. Your images are never uploaded anywhere, which matters for personal documents like IDs, contracts, or medical paperwork.',
      },
    ],
  },

  // ── 15 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-convert-pdf-tables-to-excel-free',
    title: 'How to Convert PDF Tables to Excel for Free',
    metaTitle: 'How to Convert PDF Tables to Excel with a Worked Example',
    metaDescription: 'Convert a sample PDF table to Excel, see which rows and columns should appear, and check the numbers. Includes tips for scanned tables and OCR.',
    excerpt: 'Follow a two-row PDF table into an Excel workbook, check the numbers against the original, and learn what to review when converting a scan.',
    category: 'PDF Guide',
    readTime: '5 min read',
    datePublished: '2026-06-29',
    dateModified: '2026-12-07',
    relatedTool: 'pdf-to-excel',
    relatedTools: ['excel-to-pdf', 'pdf-to-word', 'compress-pdf'],
    keywords: ['convert pdf to excel', 'pdf to excel free', 'pdf to excel converter', 'pdf table to excel', 'extract pdf table to spreadsheet'],
    sections: [
      {
        paragraphs: [
          'First, try selecting a number in your PDF. If you can highlight the digits, the converter can usually use the text and its position to rebuild the table. If you can only select the whole page as an image, the converter needs optical character recognition (OCR). In both cases, compare the exported numbers with the original before you use them in a formula.',
        ],
      },
      {
        heading: 'How to Convert a PDF Table to Excel',
        steps: [
          'Open the PDF to Excel tool and select your PDF. For a scan, choose the document language before converting.',
          'Click "Convert to Excel" and download the .xlsx workbook when it is ready.',
          'Open the workbook and compare the column headings, data rows and totals with the source PDF.',
        ],
      },
      {
        heading: 'Worked Example: Convert a Two-Row Supplies Table',
        paragraphs: [
          'On the PDF to Excel tool page, download the sample PDF under "Try a PDF table with three columns" and convert it. The sample workbook on the same page lets you compare your result.',
          'Look for three columns named Item, Units and Total. Notebook should have 3 units and a total of 18. Pencil should have 5 units and a total of 10. Adding the two values in the Total column in Excel should give 28.',
          'The sample workbook has a blank row between entries from the spacing in the PDF. Blank rows are safe to remove in this example after you confirm that both product rows and their values are present.',
        ],
      },
      {
        heading: 'Why Convert a PDF Table to Excel?',
        paragraphs: [
          'A PDF is built to look the same everywhere — it is not built to be calculated on. The moment you need to sum a column, filter rows, build a chart, or merge data from multiple reports, you need the numbers in a real spreadsheet, not locked inside a fixed-layout document.',
        ],
        bullets: [
          'Doing math on the numbers — totals, averages, formulas — which is not possible directly in a PDF.',
          'Combining data from several PDF reports into one master spreadsheet for analysis.',
          'Sorting and filtering rows, which only works in an actual table structure, not a flat PDF page.',
          'Re-using financial data (invoices, statements, budgets) in accounting software that expects spreadsheet input.',
          'Building charts and pivot tables from data that originally arrived as a static PDF report.',
        ],
      },
      {
        heading: 'What Makes PDF-to-Excel Conversion Accurate or Inaccurate',
        paragraphs: [
          'Table conversion works by detecting the visual structure of a table — rows, columns, and cell boundaries — and rebuilding it as actual spreadsheet cells. How well this works depends heavily on how the original PDF was made:',
        ],
        bullets: [
          'Native, text-based PDFs (exported directly from Excel, accounting software, or a database report) convert most accurately, because the underlying text and its position are already precise.',
          'Digital tables can benefit from clear gridlines. For an image-only scan, the browser uses the spacing of recognized words rather than rebuilding the printed grid, so look for merged or shifted cells.',
          'Scanned PDFs (a photographed or scanned paper document) require OCR to even recognize the text before table structure can be detected, which introduces more room for error, especially with small or blurry numbers.',
          'Merged cells, multi-line headers, and tables that span multiple pages are the hardest cases and are the most likely spots to double-check after conversion.',
        ],
        tip: 'If you have a choice in how the PDF was created — for example, exporting a report yourself — export directly to Excel or CSV instead of PDF if that option exists. Converting back from PDF is a workaround for when you only have the PDF, not the ideal starting point.',
      },
      {
        heading: 'Converting Scanned PDF Tables',
        paragraphs: [
          'To compare a scan with the selectable-text example, download the image-only scanned sample and its browser OCR workbook from the PDF to Excel tool. Check that Notebook shows 3 and 18, Pencil shows 5 and 10, and the Total column adds up to 28.',
          'If your PDF is a scan or photo of a printed table rather than a digitally generated document, the converter needs to run OCR (optical character recognition) first to turn the pixels into readable text before it can detect rows and columns. Scanned tables convert less reliably than digital ones — expect to spend a few minutes double-checking numbers, especially decimal points and similar-looking digits like 0/O or 1/I, which OCR can occasionally misread.',
          'For best results with a scan, make sure the original image is as high-resolution and well-lit as possible. A blurry or low-contrast scan produces far more OCR errors than a crisp 300 DPI scan.',
        ],
      },
      {
        heading: 'Checking and Cleaning Up the Result',
        bullets: [
          'Compare the row and column count in the spreadsheet against the original PDF table to catch any merged or split cells.',
          'Spot-check a handful of numbers, particularly totals and any figures with decimals, against the source PDF.',
          'Re-apply number formatting in Excel (currency symbols, decimal places, thousand separators) since these sometimes convert as plain text rather than formatted numbers.',
          'If a multi-page table split into separate sheets or got cut off at a page break, manually stitch the rows back together in one sheet before doing any calculations.',
          'Remove any header or footer text (page numbers, document titles) that got pulled into the spreadsheet alongside the actual table data.',
        ],
      },
      {
        heading: 'Converting Multiple PDF Reports at Once',
        paragraphs: [
          'If you regularly receive the same type of report as a PDF — monthly statements, weekly sales summaries — convert each one individually and then combine the resulting spreadsheets in Excel using copy-paste or a simple formula-based merge. Table layouts can shift slightly between reports (an extra column, a renamed header), so it is worth checking the first one or two conversions carefully before assuming every future report will convert identically.',
        ],
      },
      {
        heading: 'What to Do Before and After Converting',
        paragraphs: [
          'If your PDF is large or contains many pages you do not need converted, it is often faster to extract just the relevant pages first. If your source PDF is password-protected, you will need to remove that protection before any converter can read its contents.',
          'Once your spreadsheet is in good shape and you need to share a clean, non-editable version of the data again — for a report or presentation — use the Excel to PDF tool to convert it back, which is the reverse of the process in this guide.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert a PDF table to Excel for free?',
        a: 'Open the PDF to Excel tool, upload your PDF, and click "Convert to Excel." The tool detects the table structure and produces a downloadable .xlsx file with your data in actual spreadsheet cells. It is free with no sign-up required.',
      },
      {
        q: 'Can I convert a scanned PDF table to Excel?',
        a: 'Yes. Choose the language of the scan and convert it with OCR. Leave clear space between columns where possible and check small digits, decimals and column alignment in Excel. Scanned gridlines may not be carried over as cell boundaries.',
      },
      {
        q: 'Why did my PDF to Excel conversion mess up the column alignment?',
        a: 'This usually happens with tables that rely on whitespace rather than visible gridlines to separate columns, or with merged cells and multi-line headers. Native, text-based PDFs with clear gridlines convert far more reliably than complex or scanned layouts.',
      },
      {
        q: 'Will the numbers in my Excel file keep their formatting?',
        a: 'Not always automatically. Currency symbols, decimal places, and thousand separators sometimes come through as plain text. Re-apply number formatting in Excel after conversion to be safe, and spot-check key totals against the source PDF.',
      },
      {
        q: 'Can I convert a multi-page PDF table to one spreadsheet?',
        a: 'Yes, the converter processes the whole document, but a table that spans a page break can sometimes split awkwardly. Check where pages break in the original table and manually stitch any split rows back together in the resulting spreadsheet if needed.',
      },
      {
        q: 'Is there a file size limit for converting PDF to Excel?',
        a: 'The browser converter accepts PDFs up to 100 MB. The online fallback accepts PDFs up to 4 MB. If you only need one table from a large PDF, extract the relevant pages first.',
      },
    ],
  },

  // ── 16 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'resize-images-for-instagram-facebook-linkedin',
    title: 'How to Resize Images for Instagram, Facebook & LinkedIn (2026 Sizes)',
    metaTitle: 'How to Resize Images for Social Media (2026 Sizes)',
    metaDescription: 'Resize images for Instagram, Facebook, and LinkedIn for free — exact 2026 pixel dimensions for posts, stories, covers, and profile pictures, plus a quick how-to.',
    excerpt: 'Upload the wrong dimensions and a social platform crops your photo in the worst possible place. Here are the exact sizes for Instagram, Facebook, and LinkedIn, and how to resize an image to match in seconds.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-07-02',
    dateModified: '2026-07-02',
    relatedTool: 'resize-image',
    relatedTools: ['crop-image', 'compress-image', 'image-to-webp'],
    keywords: ['resize image for instagram', 'instagram image size', 'facebook cover photo size', 'linkedin image size', 'social media image sizes 2026'],
    sections: [
      {
        paragraphs: [
          'Every social platform crops, stretches, or squeezes images that do not match its expected dimensions, and the result is almost always worse than the original photo — a face cut off at the edge of a cover photo, a logo squashed on a profile picture, a landscape shot turned into an awkward square. Resizing an image to the exact pixel dimensions a platform expects fixes this before you upload, instead of hoping the platform crops it kindly. This guide gives you the current sizes for Instagram, Facebook, and LinkedIn, and exactly how to resize an image to match in a free browser tool.',
        ],
      },
      {
        heading: 'How to Resize an Image for Social Media — Step by Step',
        steps: [
          'Open the Resize Image tool and upload the photo or graphic you want to post.',
          'Enter the exact width and height in pixels for the platform and placement you are targeting (see the tables below).',
          'If you only want to shrink the file without changing its shape, turn on "lock aspect ratio" so the image scales proportionally instead of stretching.',
          'Click "Resize" and preview the result to make sure nothing important — faces, logos, text — got pushed outside the new frame.',
          'Download the resized image and upload it directly to the platform.',
        ],
      },
      {
        heading: 'Instagram Image Sizes (2026)',
        bullets: [
          'Square post: 1080 × 1080 px (1:1)',
          'Portrait post: 1080 × 1350 px (4:5) — Instagram\'s current preference; it takes up more vertical space in the feed',
          'Landscape post: 1080 × 566 px (1.91:1)',
          'Story / Reel: 1080 × 1920 px (9:16)',
          'Profile picture: 320 × 320 px (displayed as a circle, so keep the subject centered)',
        ],
        tip: 'When in doubt on Instagram, use portrait 1080 × 1350. It occupies more screen space than a square post in most people\'s feeds, which generally means more visibility for the same content.',
      },
      {
        heading: 'Facebook Image Sizes (2026)',
        bullets: [
          'Shared post image: 1200 × 630 px',
          'Cover photo (desktop): 820 × 312 px',
          'Cover photo (mobile crop): 640 × 360 px — design your cover with key content centered so it survives both crops',
          'Profile picture: 320 × 320 px (displayed smaller, but upload at full size for clarity on high-density screens)',
          'Event image: 1920 × 1005 px',
        ],
      },
      {
        heading: 'LinkedIn Image Sizes (2026)',
        bullets: [
          'Shared post image: 1200 × 627 px',
          'Profile picture: 400 × 400 px',
          'Cover (background) photo: 1584 × 396 px',
          'Company page logo: 300 × 300 px',
          'Company page cover: 1128 × 191 px',
        ],
      },
      {
        heading: 'Why Uploading the Wrong Size Backfires',
        paragraphs: [
          'When you upload an image that does not match a platform\'s expected aspect ratio, the platform does not politely resize it to fit — it crops to the closest supported ratio, usually centered, which frequently cuts off heads, logos, or text near the edges. On covers and banners this is the most common failure: a carefully designed 1600 × 400 banner with text on the left gets center-cropped on mobile and the text disappears entirely.',
          'Uploading an image far larger than needed causes a different problem — the platform compresses it itself, and you lose control over exactly how much quality is discarded. Resizing to the platform\'s actual dimensions before upload means you control the crop and the platform does less re-processing on top of it.',
        ],
      },
      {
        heading: 'Designing for Multiple Crops at Once',
        paragraphs: [
          'Cover photos and banners are the trickiest case because platforms often display different crops on desktop versus mobile, as shown in the Facebook cover sizes above. The safest approach is to keep any text or faces within the smaller, more conservative dimension (the mobile crop) even when you export at the larger desktop size — that way the important content survives regardless of which crop a given visitor sees.',
          'If you are creating one graphic to post as both a square and a portrait version (common for repurposing the same design across a square Instagram grid and a portrait Story), design with extra margin on the top and bottom. That margin gets trimmed for the square version, but the core content stays centered and intact either way.',
        ],
      },
      {
        heading: 'Resizing vs. Cropping — Which One Do You Need?',
        paragraphs: [
          'Resizing changes an image\'s pixel dimensions while keeping the same content, either stretching it to a new shape or scaling it proportionally. Cropping removes part of the image entirely to change its aspect ratio without stretching anything. For social media, you usually want to crop first to get the right aspect ratio, then resize to the exact target dimensions — that avoids the stretched, slightly distorted look that comes from forcing an image with the wrong ratio into a fixed width and height.',
          'If your source photo already has roughly the right proportions (a landscape photo you want to post as a Facebook cover, for instance), resizing alone with aspect ratio locked is enough. If the proportions are very different (a tall portrait photo you want to use as a wide LinkedIn banner), crop first with the Crop Image tool, then resize.',
        ],
      },
      {
        heading: 'Keeping File Size Reasonable',
        paragraphs: [
          'Social platforms recompress every image on upload regardless of what you send, so there is no benefit to uploading an unnecessarily large file — it only slows down your own upload and gives the platform more data to crush during its own compression pass. After resizing to the target dimensions, run the image through the Compress Image tool if it is still several megabytes; a well-compressed JPG or WebP at the correct dimensions looks identical to viewers but uploads faster and gives the platform less reason to re-compress aggressively.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best Instagram post size in 2026?',
        a: 'Portrait 1080 × 1350 px (a 4:5 ratio) is currently the best choice for standard feed posts — it takes up more vertical space in the feed than a square post. Use 1080 × 1080 for a classic square grid look, or 1080 × 1920 for Stories and Reels.',
      },
      {
        q: 'How do I resize an image without stretching it?',
        a: 'Turn on the "lock aspect ratio" option in the Resize Image tool before entering a new width or height. This scales the image proportionally instead of stretching it to fit an unrelated shape. If the target ratio is genuinely different from your source image, crop first, then resize.',
      },
      {
        q: 'What size should a Facebook cover photo be?',
        a: 'Facebook displays cover photos at 820 × 312 px on desktop and crops to roughly 640 × 360 px on mobile. Keep any text or faces centered within the smaller mobile crop so nothing important gets cut off on either device.',
      },
      {
        q: 'Why does my LinkedIn banner look cropped on mobile?',
        a: 'LinkedIn (like most platforms) crops cover images differently across devices. Design your 1584 × 396 px banner with key content — logos, text — concentrated in the center third, since the edges are the most likely to be trimmed on smaller screens.',
      },
      {
        q: 'Does resizing an image reduce its quality?',
        a: 'Shrinking an image (making it smaller) does not meaningfully reduce quality since you are simply discarding pixels you do not need. Enlarging a small image to a much larger size can introduce blurriness, since the tool has to invent new pixel data — for that, an AI upscaler works better than a basic resize.',
      },
      {
        q: 'Should I resize an image before or after compressing it?',
        a: 'Resize first, then compress. Resizing to the correct pixel dimensions removes the most unnecessary data, and compressing afterward fine-tunes the remaining file size. Doing it in the other order wastes compression effort on pixels you are about to delete anyway.',
      },
    ],
  },

  // ── 17 ─────────────────────────────────────────────────────────────────────
  {
    "slug": "how-to-upscale-image-without-losing-quality",
    "title": "How to Upscale an Image: AI 2× and 4× in Your Browser",
    "metaTitle": "How to Upscale an Image with AI (2x or 4x) - Free Online",
    "metaDescription": "Upscale an image 2x or 4x with a Real-ESRGAN AI model in your browser, or enlarge without AI. Private, no upload, saves PNG or JPG.",
    "excerpt": "Enlarge a JPG, PNG or WebP with an on-device AI model or fast interpolation. Learn the limits, when AI helps, and how to fix common problems.",
    "category": "Image Guide",
    "readTime": "8 min read",
    "datePublished": "2026-07-09",
    "dateModified": "2026-12-01",
    "relatedTool": "upscale-image",
    "relatedTools": [
      "resize-image",
      "compress-image",
      "png-to-jpg"
    ],
    "keywords": [
      "ai image upscaler free",
      "upscale image without losing quality",
      "increase image resolution",
      "ai upscaler online",
      "how to upscale an image"
    ],
    "sections": [
      {
        "heading": "How to upscale an image in your browser",
        "paragraphs": [
          "To upscale an image, open the Upscale Image tool, drop in a JPG, PNG or WebP file, choose AI upscale at 2× or 4×, and click Upscale Image. The tool runs a Real-ESRGAN neural network on your own device, so nothing is uploaded, and you can download the result as PNG or JPG.",
          "There is also a fast non-AI option that simply enlarges pixels. The two methods behave very differently, and picking the right one is the main decision in this guide. AI upscaling invents plausible detail; plain enlargement only stretches what is already there."
        ]
      },
      {
        "heading": "When and why you need to upscale",
        "paragraphs": [
          "Upscaling helps when an image is smaller than the space it must fill and you have no larger original. Common cases are a small logo that must appear on a banner, an old photo you want to print, a product shot that a marketplace rejects for being under its minimum size, or a screenshot that looks soft on a high-density display.",
          "It is not a rescue for every bad image. If you can still find the original file, a larger export from the source app, or a higher-resolution download, use that instead. Upscaling is for the cases where the small version is all you have."
        ]
      },
      {
        "heading": "Step-by-step: upscale an image",
        "paragraphs": [],
        "steps": [
          "Open the Upscale Image tool and drop in a JPG, PNG or WebP image. The tool shows the current pixel size and the output size for the scale you pick.",
          "Choose a method. AI upscale (sharper) offers 2× and 4×. Enlarge without AI (fast) offers 2×, 3× and 4×. If the image is too large for AI mode, click Resize to fit when the amber notice appears.",
          "Pick the output format: PNG for lossless output, or JPG with a quality slider from 50 to 100 (default 92).",
          "Click Upscale Image. In AI mode a progress bar counts tiles and shows an estimate of the time left. You can press Cancel at any time.",
          "Drag the comparison slider to inspect original against result, then download the file. The file name ends in the scale, for example photo-4x.png."
        ]
      },
      {
        "heading": "Choosing between AI and non-AI enlargement",
        "paragraphs": [
          "AI mode uses the realesr-general-x4v3 Real-ESRGAN model. The first run downloads a model of roughly 5 MB from this site, and your browser caches it afterwards. The image is cut into overlapping tiles of 192 pixels, each tile is enlarged by the model, and the tiles are blended with feathered edges so seams are not visible. The 2× setting runs the 4× model and then scales the result down by half.",
          "Non-AI mode uses the browser's built-in high-quality canvas smoothing. It is instant, works on any size your device can hold in memory, and never alters content. It also never adds sharpness, so edges stay soft as the scale grows.",
          "As a rule: use AI for photographs, textures and artwork where a slightly invented fine detail is acceptable. Use non-AI when fidelity matters more than sharpness, such as a scan of a document, a chart, or anything where an invented stroke could change the meaning."
        ]
      },
      {
        "heading": "Reference: limits, formats and behaviour",
        "bullets": [
          "Input formats: JPG, PNG and WebP. For HEIC, BMP or AVIF files, convert them first with the matching converter.",
          "AI 4× accepts images up to 1,500 px on the long edge, so the largest output is 6,000 px on the long edge.",
          "AI 2× accepts images up to 3,000 px on the long edge, which also gives a 6,000 px maximum output.",
          "Larger images in AI mode need Resize to fit, which shrinks the image to the limit first. That discards detail before the AI sees it, so crop instead if you only need part of the picture.",
          "Non-AI mode offers 2×, 3× and 4× and has no fixed edge limit, though very large results can run out of device memory.",
          "Output formats: PNG, or JPG with quality from 50 to 100. JPG has no transparency, so transparent areas are flattened onto white.",
          "Transparency in PNG and WebP is kept. The model only sees colour, so the alpha channel is enlarged separately with smooth scaling, and soft edges may look slightly different from the colour detail.",
          "Speed: with WebGPU the tiles run on your graphics card. Without it, the tool falls back to the CPU through WebAssembly, and a large image can take several minutes. The progress label shows GPU or CPU.",
          "Privacy: the image never leaves your device. Only the model file is downloaded."
        ]
      },
      {
        "heading": "Common mistakes and how to fix them",
        "bullets": [
          "The result looks smooth but not sharp. You probably used non-AI mode. Switch to AI upscale, which adds detail rather than only stretching pixels.",
          "Faces, hands or small text look wrong. The AI invents detail and can guess incorrectly. Compare with the slider, try 2× instead of 4×, or use non-AI mode for that image.",
          "The tool says the image is too large. AI limits are 1,500 px at 4× and 3,000 px at 2×. Use Resize to fit, crop the image, or choose 2×.",
          "It is taking minutes. Your browser has no WebGPU, so it is running on the CPU. Try a recent desktop Chrome or Edge, use a smaller image, or pick 2×.",
          "Not enough memory error. Close other tabs, try a smaller image or 2×, and avoid phones for large files, since the tool warns that they can run out of memory.",
          "The output file is huge. A 4× enlargement has sixteen times as many pixels. Save as JPG at quality 80 to 90, or run the result through the image compressor.",
          "The background turned white. You saved as JPG. Choose PNG to keep transparency.",
          "Upscaling a screenshot of a photo made things worse. Compression artifacts in the source get enlarged too. Start from the cleanest original you have."
        ]
      },
      {
        "heading": "Tips for the best results",
        "paragraphs": [
          "Quality in equals quality out. Start with the largest, least compressed source, and fix obvious problems such as a wrong crop or rotation before upscaling, because the AI will enlarge those flaws too.",
          "Match the scale to your need. If a print or banner needs 2,400 px and you have 1,200 px, 2× is enough. Going to 4× only adds processing time, file size and more invented detail."
        ],
        "tip": "Always check the result at the size it will be viewed. Zoom to 100% in the comparison slider and look at eyes, text, straight edges and skin. If anything looks plastic or distorted, rerun at 2× or use the non-AI option."
      },
      {
        "heading": "Output choices and file size",
        "paragraphs": [
          "Use PNG when the image will be edited again, contains text or flat colour, or needs transparency. Use JPG for photographs that are going straight to a web page or an email, where a quality of 85 to 92 keeps files far smaller with little visible change.",
          "Upscaled files grow fast. Doubling width and height creates four times as many pixels, and a 4× setting creates sixteen times as many. Actual file size depends on content and format, so there is no fixed multiplier, but plan for a noticeably larger file and compress it afterward if it is going online."
        ],
        "tip": "For web use, upscale first, then compress. Compressing before upscaling bakes blocky artifacts into the source that the enlargement then magnifies."
      },
      {
        "heading": "Related tasks",
        "paragraphs": [
          "If you only need exact pixel dimensions without any added detail, the Resize Image tool (/resize-image) sets width and height directly. After upscaling, shrink the file with Compress Image (/compress-image). If a transparent PNG must become a smaller JPG for upload, PNG to JPG (/png-to-jpg) handles the conversion."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is this an AI upscaler?",
        "a": "Yes, by default. AI mode runs the Real-ESRGAN realesr-general-x4v3 model inside your browser at 2× or 4×. A separate Enlarge without AI option does plain browser interpolation at 2×, 3× or 4×."
      },
      {
        "q": "Is my image uploaded anywhere?",
        "a": "No. The image is processed entirely on your device. The only download is the model file of roughly 5 MB the first time you use AI mode, which your browser then caches."
      },
      {
        "q": "Does AI upscaling recover real detail?",
        "a": "No. It generates plausible detail learned from many photos, which usually looks sharper but is not the true original. Faces and small text can look slightly off, so compare before and after with the slider before using the result."
      },
      {
        "q": "What are the size limits?",
        "a": "AI 4× works on images up to 1,500 px on the long edge and AI 2× up to 3,000 px, so either can output up to 6,000 px. Larger images need Resize to fit first. Non-AI mode has no fixed limit but is bounded by device memory."
      },
      {
        "q": "Why is upscaling slow on my device?",
        "a": "Without WebGPU the model runs on the CPU, and large images can take several minutes. The progress bar shows tiles completed and an estimated time remaining, and you can cancel at any point."
      },
      {
        "q": "Which output format should I choose?",
        "a": "Choose PNG for lossless output and to keep transparency. Choose JPG, with quality from 50 to 100, for smaller photo files; transparent areas become white because JPG has no alpha channel."
      },
      {
        "q": "Is 2× or 4× better?",
        "a": "Use 2× when it reaches the size you need, since it is faster, allows larger inputs and invents less detail. Use 4× for very small sources, remembering the 1,500 px input limit."
      },
      {
        "q": "Can I upscale transparent PNGs?",
        "a": "Yes. Transparency is preserved, because the alpha channel is enlarged separately with smooth scaling. Save as PNG, as JPG would flatten it onto white."
      }
    ]
  },

  // ── 18 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-add-watermark-to-photos',
    title: "How to Add a Text Watermark to JPG, PNG and WebP Photos",
    metaTitle: "How to Add a Watermark to JPG and PNG Photos",
    metaDescription: "Add a text watermark to a JPG, PNG or WebP photo. Choose position and opacity, check the export, and understand the limits of a visible watermark.",
    excerpt: "Put your name or copyright text on a photo without uploading it for processing. This guide matches the controls in the image watermark tool.",
    category: 'Image Guide',
    readTime: "3 min read",
    datePublished: '2026-07-13',
    dateModified: "2026-09-29",
    relatedTool: 'add-watermark-image',
    relatedTools: ['compress-image', 'resize-image', 'add-text-to-image'],
    keywords: ['add watermark to photos', 'watermark photo online free', 'how to watermark images', 'photo watermark tool', 'protect photos from theft'],
    sections: [
  {
    "heading": "Choose text that fits the photo",
    "paragraphs": [
      "Use a short name, website or copyright notice. This tool uses text rather than a logo file and selects the font size automatically from the image width. Long phrases can extend beyond the edge, especially on narrow photos."
    ]
  },
  {
    "heading": "Add a watermark to a JPG",
    "paragraphs": [],
    "steps": [
      "Open Add Watermark to Image and select one JPG, PNG or WebP file up to 50 MB.",
      "Enter your text and select Bottom Right, Bottom Left, Center, Top Right or Top Left.",
      "Adjust opacity between 10% and 90%, then click Add Watermark.",
      "Click Download and inspect the exported copy. Keep your original photo."
    ]
  },
  {
    "heading": "Pick a readable position and opacity",
    "paragraphs": [
      "Try a corner for a discreet credit, or the center when you want the mark to be harder to crop away. Start near the middle of the opacity range and inspect both light and dark parts of the photo. The best position depends on the image; avoid covering a face, label or other essential detail."
    ]
  },
  {
    "heading": "What happens to the file?",
    "paragraphs": [
      "The image retains its pixel dimensions and is re-encoded in its supported source format. JPG and WebP export can change detail because those formats may be lossy. A PNG export also becomes a newly rendered image, so do not assume original metadata is retained. Processing happens in the browser."
    ]
  },
  {
    "heading": "Know the limits",
    "paragraphs": [
      "There is no batch or logo-watermark option in this tool. A visible mark can identify your work, but it cannot stop copying, cropping or retouching. For a document, use Add Watermark to PDF instead; that tool labels every page with text."
    ]
  }
],
    faqs: [
  {
    "q": "Can I add a watermark to JPG for free?",
    "a": "Yes. Select a JPG, enter your text, set position and opacity, process it and download a copy without registration."
  },
  {
    "q": "Can I watermark multiple photos at once?",
    "a": "The current tool works on one image at a time."
  },
  {
    "q": "Can the tool remove someone else’s watermark?",
    "a": "No. It adds a text overlay; it does not remove an existing watermark."
  }
],
  },

  // ── 19 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'why-are-images-saving-as-webp',
    title: 'Why Are My Images Saving as WebP? How to Convert Them to PNG',
    metaTitle: 'Why Are Images Saving as WebP? How to Convert Them',
    metaDescription: 'Images saving as WebP instead of JPG or PNG? Here is why it happens and how to convert WebP files back to PNG for free in your browser, no software needed.',
    excerpt: 'You right-click "Save Image As" and get a .webp file instead of a .jpg or .png. Here is why that happens, whether it matters, and how to convert WebP images back to PNG in seconds.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-07-20',
    dateModified: '2026-07-20',
    relatedTool: 'webp-to-png',
    relatedTools: ['png-to-jpg', 'jpg-to-png', 'image-to-webp'],
    keywords: ['why are my images saving as webp', 'webp to png', 'convert webp to png', 'images downloading as webp', 'webp file format'],
    sections: [
      {
        paragraphs: [
          'You right-click an image on a website, choose "Save Image As," and the file that lands in your Downloads folder ends in .webp instead of the .jpg or .png you expected. Then you try to open it in an older program, upload it to a form that only accepts JPG or PNG, or attach it to a document — and it does not work. This is one of the most common image frustrations people run into today, and it is not a bug on your end. Here is exactly why it happens and how to fix it in a few seconds.',
        ],
      },
      {
        heading: 'Why Do Images Save as WebP?',
        paragraphs: [
          'WebP is an image format developed by Google that compresses images significantly smaller than JPG or PNG while keeping comparable quality. Because of that efficiency, most major websites — including news sites, e-commerce stores, and social platforms — now serve their images in WebP by default. It loads faster, uses less bandwidth, and improves page speed scores, so site owners have strong incentive to use it.',
          'When you save or download an image from one of these sites, your browser saves the exact file the server sent you — which is WebP, not the JPG or PNG the site might display information about elsewhere. This is not something happening on your computer; it is a decision made by the website. Screenshot tools, some browser extensions, and a few operating system utilities can also default to WebP for the same file-size reasons.',
        ],
      },
      {
        heading: 'Is WebP a Bad Format?',
        paragraphs: [
          'No — WebP is a genuinely good, modern format. It typically produces files 25–35% smaller than an equivalent-quality JPG, and it supports transparency like PNG while still compressing well. Every major browser (Chrome, Firefox, Safari, Edge) has supported WebP for years, so viewing a .webp file online is never a problem.',
          'The issue is compatibility outside the browser. Many older applications, some versions of Microsoft Office and Photoshop, certain print shops, and some upload forms still only accept JPG or PNG. If you have hit an "unsupported file type" error trying to use a WebP image, that is the reason — the format itself is fine, but not every tool has caught up to it yet.',
        ],
        tip: 'If you just need to view a WebP file, any modern browser or image viewer opens it natively — no conversion needed. Convert only when a specific tool or platform rejects the format.',
      },
      {
        heading: 'How to Convert WebP to PNG — Step by Step',
        steps: [
          'Open the WebP to PNG tool and drag in your .webp file (or click to browse and select it).',
          'The tool converts the image entirely in your browser — nothing is uploaded to a server.',
          'Preview the converted PNG to confirm it looks correct, including transparency if the original had it.',
          'Click "Download" to save the PNG file to your device.',
          'Repeat for additional files, or convert several images one after another — your original WebP files are never modified.',
        ],
      },
      {
        heading: 'WebP to PNG or WebP to JPG — Which Should You Pick?',
        paragraphs: [
          'Both are valid conversion targets, and the right choice depends on what the image is for.',
        ],
        bullets: [
          'Convert to PNG when the image has transparency (a logo, icon, or graphic with a see-through background) or when you need a lossless result for editing — PNG preserves every pixel exactly.',
          'Convert to JPG when the image is a photo with no transparency and you want a smaller file size for email, documents, or general sharing. Use the PNG to JPG tool as a second step if you already converted to PNG first.',
          'If you are unsure, PNG is the safer default — it never discards quality, and you can always compress or convert it further afterward.',
        ],
      },
      {
        heading: 'Why Some Sites Force WebP Downloads You Cannot Avoid',
        paragraphs: [
          'A small but growing number of sites only offer WebP with no JPG or PNG fallback at all — there is nothing on your end to change about how the download happens. In these cases, converting after the fact with the WebP to PNG tool is the fastest fix: download the WebP as usual, then convert it locally in a few seconds. There is no browser setting that will make a website hand you a JPG when its server is only configured to send WebP.',
          'If you manage a website yourself and want the opposite outcome — smaller, faster-loading images — the JPG to WebP tool does exactly what these sites are doing: takes your JPG or PNG images and compresses them into WebP for better page performance.',
        ],
      },
      {
        heading: 'Converting Multiple WebP Images',
        paragraphs: [
          'If you regularly download several WebP images from the same source — a product catalog, a set of screenshots, stock photos for a project — convert each one through the WebP to PNG tool the same way. Because everything runs locally in your browser, there is no file limit tied to an account or subscription, and no images are stored or uploaded anywhere in the process.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why are my downloaded images saving as WebP instead of JPG?',
        a: 'The website you downloaded the image from is serving WebP files directly, usually because WebP loads faster and uses less bandwidth than JPG or PNG. Your browser saves the exact file the server sends, so the download reflects the site\'s format choice, not a setting on your device.',
      },
      {
        q: 'How do I convert a WebP image to PNG for free?',
        a: 'Use the WebP to PNG tool. Upload your .webp file, let it convert in your browser, and download the PNG. It is free, requires no account, and your original file is never modified.',
      },
      {
        q: 'Can I stop images from downloading as WebP?',
        a: 'Not directly — the format is chosen by the website serving the image, not by a setting in your browser. The reliable fix is to download the WebP file as usual, then convert it to PNG or JPG afterward using a converter tool.',
      },
      {
        q: 'Is WebP lower quality than JPG or PNG?',
        a: 'No. WebP typically produces smaller files than JPG at the same visual quality, and it supports transparency like PNG. The compatibility issue is with older software and some upload forms that have not added WebP support, not with image quality.',
      },
      {
        q: 'Should I convert WebP to PNG or JPG?',
        a: 'Convert to PNG if the image needs transparency or you want a lossless file for editing. Convert to JPG if it is a photo without transparency and you want the smallest practical file size for sharing or email.',
      },
      {
        q: 'Will converting WebP to PNG reduce image quality?',
        a: 'No. PNG is a lossless format, so converting from WebP to PNG preserves the image data without additional compression artifacts. The resulting file will typically be larger than the original WebP, which is expected since PNG does not compress as aggressively.',
      },
    ],
  },

  // ── 20 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-convert-pdf-to-jpg-images',
    title: 'How to Convert PDF Pages to JPG Images (Free & Private)',
    metaTitle: 'Convert PDF to JPG Images — Free & Private (2026)',
    metaDescription: 'Convert PDF pages to JPG images for free, right in your browser. No uploads, no watermarks, no software — download every page as a high-quality image.',
    excerpt: 'Need JPG images instead of a PDF document? Here is exactly how to convert every page of a PDF into a JPG image for free, without installing software or uploading your file anywhere.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2026-07-23',
    dateModified: '2026-07-23',
    relatedTool: 'pdf-to-jpg',
    relatedTools: ['jpg-to-pdf', 'pdf-to-png', 'compress-image'],
    keywords: ['convert pdf to jpg', 'pdf to jpg images', 'pdf to jpg converter', 'save pdf pages as images', 'pdf to jpg online free'],
    sections: [
      {
        paragraphs: [
          'Sometimes a PDF is not what you actually need — you need the pages as images. Maybe you want to drop a page into a slide deck, post it on social media, embed it in a webpage, or attach it somewhere that only accepts JPG files. Converting a PDF to JPG images solves this in seconds, and you can do it entirely for free in your browser without installing anything or sending your file to a third-party server.',
        ],
      },
      {
        heading: 'Why Convert a PDF to JPG?',
        paragraphs: [
          'PDFs are built for documents — fixed layout, print-ready, multi-page. JPGs are built for images — they display natively in any browser, drop straight into design tools, and work anywhere an upload form asks for a picture rather than a document.',
        ],
        bullets: [
          'Sharing a single page on social media, in a chat app, or in an email body where a document attachment will not preview.',
          'Embedding a diagram, chart, or scanned page directly into a website or blog post.',
          'Uploading a page to a platform (a form, a listing site, a design tool) that only accepts image files, not PDFs.',
          'Creating thumbnails or previews of document pages for a portfolio or catalog.',
          'Pulling a signature, photo, or graphic out of a PDF so it can be reused as a standalone image.',
        ],
      },
      {
        heading: 'How to Convert a PDF to JPG — Step by Step',
        steps: [
          'Open the PDF to JPG tool and click "Select File" or drag your PDF into the upload area.',
          'The tool renders every page of your PDF as a separate image automatically.',
          'Preview the pages as thumbnails to confirm they look correct before downloading.',
          'Download a single page as a JPG, or click "Download All" to get every page as a ZIP file.',
          'Open the JPG files to confirm quality — each one matches the original page at high resolution.',
        ],
      },
      {
        heading: 'Does Converting to JPG Reduce Quality?',
        paragraphs: [
          'Converting a PDF page to JPG involves rendering that page as a raster image, which is a fundamentally different format from the vector text and graphics inside a PDF. At a high enough resolution, the difference is invisible for normal viewing and sharing — text stays sharp, images stay clear, and colours render accurately.',
          'The one thing to know: JPG uses lossy compression, so at very high zoom levels you may notice slight softening compared to the original vector PDF. This is expected and rarely matters outside of print production, where you would want to keep the original PDF or export a higher-resolution image instead.',
        ],
        tip: 'If you need a lossless image instead — for example, a diagram with sharp lines and flat colours — use the PDF to PNG tool instead. PNG preserves every pixel exactly, at the cost of a larger file size.',
      },
      {
        heading: 'Converting Multi-Page PDFs',
        paragraphs: [
          'A PDF with multiple pages converts to one JPG per page, not a single combined image. This keeps each page independently usable — you can share just the one page you need instead of a giant stitched image.',
          'For a 20-page PDF, you get 20 separate JPG files, downloadable individually or all at once as a ZIP. If you only need specific pages converted, use the Split PDF or Extract PDF Pages tool first to pull out just those pages, then convert the smaller PDF to JPG.',
        ],
      },
      {
        heading: 'PDF to JPG vs. PDF to PNG — Which Should You Use?',
        paragraphs: [
          'Both tools convert PDF pages into standalone images, but they serve slightly different purposes.',
        ],
        bullets: [
          'PDF to JPG — smaller files, best for photos, scanned documents, and pages you plan to share or upload where file size matters.',
          'PDF to PNG — larger files but lossless and supports transparency, best for diagrams, screenshots, and pages with flat colours or sharp lines where crispness matters more than file size.',
          'If you are not sure which to pick, JPG is the safer default for general sharing — it is universally supported and produces manageable file sizes.',
        ],
      },
      {
        heading: 'Going the Other Direction: JPG Back to PDF',
        paragraphs: [
          'If you end up with a set of JPG images that need to become a single PDF document again — for example, after editing individual pages as images — use the JPG to PDF tool. It combines multiple JPGs into one PDF, in whatever order you choose.',
        ],
      },
      {
        heading: 'Is It Safe to Convert a PDF to JPG Online?',
        paragraphs: [
          'The PDF to JPG tool processes your file directly in your browser using PDF.js — your document is never uploaded to a server. This matters for contracts, ID scans, financial statements, and any other sensitive document you would rather not send to a third party just to get an image out of it.',
          'Once you close the browser tab, nothing about your file remains anywhere outside your own device.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert a PDF to JPG for free?',
        a: 'Open the PDF to JPG tool, upload your PDF, and the tool renders every page as a separate JPG image automatically. Download individual pages or all of them at once as a ZIP. It is completely free with no registration and no file uploaded to a server.',
      },
      {
        q: 'Does converting a PDF to JPG reduce image quality?',
        a: 'At normal viewing sizes, no visible difference. JPG uses lossy compression, so at extreme zoom levels there can be slight softening compared to the original PDF. For a lossless result, use the PDF to PNG tool instead.',
      },
      {
        q: 'Can I convert only specific pages of a PDF to JPG?',
        a: 'Yes. Use the Split PDF or Extract PDF Pages tool first to pull out the pages you need, then run the smaller PDF through the PDF to JPG tool to convert just those pages.',
      },
      {
        q: 'What happens to a multi-page PDF when converted to JPG?',
        a: 'Each page becomes its own separate JPG image — a 10-page PDF produces 10 JPG files. You can download them individually or all together as a ZIP file.',
      },
      {
        q: 'Is my PDF uploaded to a server when I convert it to JPG?',
        a: 'No. The conversion runs entirely in your browser using PDF.js. Your file never leaves your device, which makes it safe for sensitive or private documents.',
      },
      {
        q: 'Should I use JPG or PNG when converting a PDF page to an image?',
        a: 'Use JPG for photos, scanned pages, and general sharing where smaller file size matters. Use PNG for diagrams, screenshots, or pages with flat colours and sharp lines where you want a lossless result.',
      },
    ],
  },

  // ── 21 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'convert-gif-to-mp4-video',
    title: 'GIF to MP4: How to Convert GIFs to Video (and Why You Should)',
    metaTitle: 'GIF to MP4 — Convert Any GIF to Video for Free',
    metaDescription: 'Convert GIF to MP4 for free in your browser. Smaller file size, smoother playback, and full support on every platform. No upload, no software needed.',
    excerpt: 'GIFs are convenient but bloated and low quality compared to video. Here is how to convert a GIF to MP4 for free — and why the result looks better and loads faster everywhere you post it.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-07-27',
    dateModified: '2026-07-27',
    relatedTool: 'gif-to-mp4',
    relatedTools: ['mp4-to-gif', 'compress-image', 'resize-image'],
    keywords: ['convert gif to mp4', 'gif to mp4 converter', 'gif to video', 'convert gif to video free', 'gif to mp4 online'],
    sections: [
      {
        paragraphs: [
          'The GIF format has been around since 1987, and it shows. GIFs are surprisingly large for how little visual quality they deliver, they cap out at 256 colors, and they have no audio track. Yet GIFs are everywhere — memes, product demos, reaction clips, short screen recordings. Converting a GIF to MP4 fixes nearly every weakness of the format while keeping the same short, looping, silent clip people actually want. Here is why that trade is almost always worth it, and how to do the conversion for free in your browser.',
        ],
      },
      {
        heading: 'Why Convert a GIF to MP4?',
        paragraphs: [
          'MP4 uses modern video compression, so the same clip is dramatically smaller as an MP4 than as a GIF — often 5 to 10 times smaller for the same visual content. That matters everywhere file size affects load time: web pages, emails, chat apps, and mobile data usage. GIFs are also limited to 256 colors total, which causes visible banding and dithering in anything with gradients, photos, or smooth color transitions; MP4 has no such limit and renders full color depth. On top of that, MP4 plays back smoother, since GIF playback speed and frame timing can behave inconsistently across browsers and apps, while video formats are built for consistent, efficient playback.',
        ],
        bullets: [
          'Smaller file size — typically an 80–90% reduction for the same clip.',
          'Full color range — no more banding on gradients, skin tones, or photos.',
          'Faster page loads — smaller files mean your website or app loads quicker, which also helps SEO and mobile experience.',
          'Wider compatibility — MP4 is the standard video format accepted everywhere, including places that reject animated GIFs or convert them automatically anyway.',
        ],
      },
      {
        heading: 'How to Convert GIF to MP4 — Step by Step',
        steps: [
          'Open the GIF to MP4 tool and upload your GIF file, or drag it into the upload area.',
          'The tool reads the GIF entirely in your browser — nothing is uploaded to a server.',
          'Click "Convert to MP4" and wait a few seconds while the frames are re-encoded as an H.264 video.',
          'Preview the resulting MP4 to confirm the animation and timing look correct.',
          'Click "Download" to save the MP4 file to your device.',
        ],
      },
      {
        heading: 'Does the Animation Still Loop?',
        paragraphs: [
          'Whether an MP4 loops automatically depends on where you use it, not on the file itself. On most social platforms and messaging apps, short MP4 clips play on loop automatically once posted, the same way a GIF would. If you embed the MP4 on your own website, add the loop attribute to your video tag (or check the loop setting in whatever platform you are uploading to) to get the same continuous playback GIFs are known for.',
          'The visual content of the animation — every frame, in the same order and timing — carries over exactly. What changes is the underlying file format, not what you see when it plays.',
        ],
        tip: 'If a platform specifically requires a GIF file (some legacy chat apps and a handful of forums), keep the original GIF for that use case and use the MP4 version everywhere else, especially on your own website.',
      },
      {
        heading: 'What About Audio?',
        paragraphs: [
          'GIFs never contain audio — it is not part of the format. When you convert a GIF to MP4, the resulting video is silent, matching the source exactly; no audio track is added or expected. If you are looking to add sound to a GIF-style clip, you would need to start from a video file with audio rather than a GIF, since the audio information simply does not exist in a GIF to begin with.',
        ],
      },
      {
        heading: 'MP4 vs. GIF: Which Should You Actually Use?',
        paragraphs: [
          'For almost every modern use case, MP4 is the better choice. The main reason people still reach for GIF is habit and the fact that some platforms historically only accepted GIFs for short animations — but nearly all major platforms now accept MP4 for the same purpose and often auto-convert GIFs on their end anyway. Keep GIF only when you specifically need a file that plays in a plain <img> tag with zero video player logic (rare), or when a specific older tool you rely on genuinely does not accept video uploads.',
        ],
        bullets: [
          'Posting on social media — MP4 uploads faster, looks sharper, and most platforms convert GIFs to video internally regardless.',
          'Embedding on a website — MP4 loads faster and reduces bandwidth costs, which directly helps page speed scores.',
          'Sending over chat or email — smaller MP4 files send faster and are less likely to hit attachment size limits.',
          'Sharing a plain animated image with no player controls — GIF remains the simpler choice here, since it is just an image, not a video.',
        ],
      },
      {
        heading: 'Going the Other Direction',
        paragraphs: [
          'If you have a short video clip and want a GIF instead — for a meme, a sticker, or a platform that specifically wants a GIF — use the MP4 to GIF tool to convert it back. Keep in mind that going from MP4 to GIF re-introduces the 256-color limit and larger file size, so only convert to GIF when the destination genuinely requires it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert a GIF to MP4 for free?',
        a: 'Use the GIF to MP4 tool on this page. Upload your GIF, click Convert, and download the MP4. The conversion happens in your browser — no account, no watermark, and no upload to a server.',
      },
      {
        q: 'Will converting a GIF to MP4 reduce quality?',
        a: 'No — quality actually improves in most cases. GIF is limited to 256 colors, so converting to MP4 removes the color banding GIFs are known for. The MP4 will also be significantly smaller in file size for the same clip.',
      },
      {
        q: 'Does an MP4 loop automatically like a GIF?',
        a: 'On most social platforms and messaging apps, yes — short MP4 clips auto-loop the same way GIFs do. If you embed the video on your own website, set the loop attribute on the video player to get continuous playback.',
      },
      {
        q: 'Why is my GIF file so much bigger than a video of the same clip?',
        a: 'GIF uses an older, less efficient compression method with no support for modern video codecs. The same animation encoded as MP4 with H.264 compression is typically 80–90% smaller because video codecs are built specifically for this kind of frame-to-frame compression.',
      },
      {
        q: 'Can I add sound when converting a GIF to MP4?',
        a: 'No. GIFs never contain audio, so there is no sound data to carry over. The resulting MP4 will be a silent video that matches the original GIF exactly. To get an MP4 with audio, you would need to start from a video source that already has sound.',
      },
      {
        q: 'Is there a size limit for the GIF to MP4 converter?',
        a: 'No. The tool runs locally in your browser, so there is no server-imposed limit — you are only limited by your device memory, which comfortably handles GIFs well beyond typical file sizes.',
      },
    ],
  },

  // ── 22 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-make-a-gif-from-a-video',
    title: 'How to Make a GIF from a Video (MP4 to GIF, Free)',
    metaTitle: 'How to Make a GIF from a Video Online — Free & Fast',
    metaDescription: 'Make a GIF from a video for free in your browser. Upload an MP4, trim the clip, and download a looping GIF — no software or watermark.',
    excerpt: 'Turning a video clip into a looping GIF takes seconds once you know the right settings. This guide covers exactly how to convert MP4 to GIF for free, and how to keep the file size small.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-08-03',
    dateModified: '2026-08-03',
    relatedTool: 'mp4-to-gif',
    relatedTools: ['gif-to-mp4', 'compress-image', 'resize-image'],
    keywords: ['how to make a gif from a video', 'mp4 to gif', 'convert video to gif free', 'video to gif converter online', 'make a gif online'],
    sections: [
      {
        paragraphs: [
          'Making a GIF from a video is one of the most common small edits people need — a funny clip for a group chat, a reaction for social media, a short product demo to embed on a page that does not support video playback. You do not need a video editor or any software installation to do it. A free browser-based converter can turn any short MP4 clip into a looping GIF in seconds, entirely on your device.',
        ],
      },
      {
        heading: 'Why Convert a Video to GIF?',
        paragraphs: [
          'GIFs and videos serve different purposes, and that difference is exactly why people convert between them.',
        ],
        bullets: [
          'Autoplay everywhere — GIFs play automatically and loop on nearly every platform, including places that block autoplaying video (some messaging apps, older forums, certain email clients).',
          'No player controls — a GIF just plays; there is no pause button, progress bar, or "click to play" overlay to distract from a quick moment.',
          'Universal compatibility — GIF is one of the oldest and most widely supported image formats, so it displays correctly almost anywhere without a video codec or player.',
          'Easy sharing — many chat apps, forums, and social platforms treat GIFs as images, making them easier to paste inline than a video file.',
          'Short, repeatable moments — reactions, memes, and looping demos work better as a few-second loop than as a video with a start and end.',
        ],
      },
      {
        heading: 'How to Make a GIF from a Video — Step by Step',
        steps: [
          'Open the MP4 to GIF tool and click "Select File" or drag your video into the upload area.',
          'Set the start and end time to trim the clip to just the part you want as a GIF — shorter clips make smaller, faster-loading files.',
          'Choose a frame rate. Lower frame rates (10–15 fps) keep the file size down; higher frame rates (24–30 fps) look smoother but produce larger files.',
          'Set the output width if you want to resize the GIF smaller — reducing dimensions is one of the most effective ways to shrink file size.',
          'Click "Convert to GIF." The tool processes the clip in your browser and generates the animated GIF.',
          'Preview the result, then download the GIF file to your device.',
        ],
      },
      {
        heading: 'Why Are GIFs Sometimes Huge Files?',
        paragraphs: [
          'GIF is an older format that does not compress video the way modern codecs do — every frame is stored as a series of individual images, so a long or high-resolution clip can produce a surprisingly large file. A 10-second clip at full resolution and 30 fps can easily exceed 20–30MB as a GIF, even though the source MP4 might be a fraction of that size.',
          'This is normal and expected — it is a limitation of the GIF format itself, not a problem with the conversion. The fix is controlling the three variables that determine GIF size: clip length, frame rate, and dimensions.',
        ],
        tip: 'If your GIF is too large for the platform you are uploading to (many chat apps and forums cap GIF size around 5–15MB), trim the clip shorter first, then reduce the frame rate before reducing dimensions — trimming has the biggest impact on file size.',
      },
      {
        heading: 'Getting the Smallest Possible GIF',
        bullets: [
          'Trim to the essential moment — a 2–3 second loop is almost always enough, and cutting length in half roughly halves the file size.',
          'Lower the frame rate — 12–15 fps looks smooth for most reactions and short clips while cutting file size significantly compared to the source video\'s native frame rate.',
          'Reduce the output width — a GIF at 480px wide is dramatically smaller than the same clip at 1080px, and most platforms display GIFs at a small size anyway.',
          'Avoid busy, high-motion footage if size matters most — scenes with lots of movement and color change compress less efficiently than simpler footage.',
          'Crop out unnecessary background — a tighter frame means fewer pixels to encode in every frame of the loop.',
        ],
      },
      {
        heading: 'GIFs Do Not Have Sound',
        paragraphs: [
          'The GIF format has no audio track at all — it is purely a sequence of images played in a loop. When you convert a video with sound into a GIF, the audio is simply discarded; there is no way to preserve it, no matter which converter you use. This is a limitation of the format, not a setting you can toggle.',
          'If the sound is an important part of the clip — a joke that only lands with the audio, a voiceover, background music — a GIF is the wrong format entirely. In that case, keep the clip as a short MP4 instead, or use a platform that supports short video clips with sound rather than converting to GIF.',
        ],
      },
      {
        heading: 'Does the GIF Loop Automatically?',
        paragraphs: [
          'Yes. Standard GIF conversion produces an infinitely looping animation by default — as soon as it reaches the last frame, it restarts from the beginning. This is standard behavior across virtually every platform that displays GIFs, so there is nothing extra to configure for looping to work.',
        ],
      },
      {
        heading: 'Converting the Other Direction',
        paragraphs: [
          'If you already have a GIF and need it as a video instead — for example, a platform that requires MP4 uploads rather than GIFs, or you want a smaller file with the same visual content — use the GIF to MP4 tool. MP4 uses modern video compression, so the same animation is typically far smaller as an MP4 than as a GIF, at equal or better visual quality.',
        ],
      },
      {
        heading: 'Cleaning Up the Source Video First',
        paragraphs: [
          'If your source video is portrait, landscape, or an unusual aspect ratio and you only want part of the frame in the final GIF, resize or crop it before converting. Use the Resize Image tool on individual frames if needed, or trim to the correct region directly in your video player before uploading. Starting with exactly the footage you want avoids wasted file size on parts of the frame nobody needs to see.',
          'This step matters most for clips filmed vertically on a phone but destined for a platform or chat that displays GIFs at a wider aspect ratio — without cropping first, you end up with unnecessary black bars or wasted space baked into every frame of the final GIF.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I make a GIF from a video for free?',
        a: 'Open the MP4 to GIF tool, upload your video, trim it to the section you want, and click "Convert to GIF." The tool processes everything in your browser and the GIF downloads directly. It is completely free with no watermark.',
      },
      {
        q: 'What is the best frame rate for a GIF?',
        a: '10–15 fps is a good default for most reactions and short clips — it looks smooth while keeping the file size manageable. Use 24–30 fps only when you need very smooth motion and file size is not a concern.',
      },
      {
        q: 'Why is my GIF so much larger than the original video?',
        a: 'GIF stores each frame individually and does not compress as efficiently as modern video codecs like MP4. This is a limitation of the format itself. Reduce the clip length, frame rate, or dimensions to bring the file size down.',
      },
      {
        q: 'Is there a maximum video length for converting to GIF?',
        a: 'There is no hard limit, but longer clips produce much larger GIF files because of how the format stores frames. For practical file sizes, keep clips under 10–15 seconds, and trim to the essential moment whenever possible.',
      },
      {
        q: 'Can I convert a GIF back into a video?',
        a: 'Yes. Use the GIF to MP4 tool to convert an animated GIF into an MP4 video file, which is typically much smaller than the GIF at the same visual quality.',
      },
      {
        q: 'Will the GIF loop automatically when I share it?',
        a: 'Yes. GIFs generated from video are set to loop infinitely by default, which is how virtually every platform displays them — no extra setting is needed.',
      },
    ],
  },

  // ── 23 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-delete-pages-from-pdf',
    title: 'How to Delete Pages from a PDF (Free, No Software)',
    metaTitle: 'How to Delete Pages from a PDF for Free',
    metaDescription: 'Delete pages from a PDF in seconds — free, in your browser. Remove one page, several pages, or a range without installing software.',
    excerpt: 'A blank scan, a duplicate cover sheet, an outdated appendix — deleting a page from a PDF should not require a full editor. Here is exactly how to do it for free, in your browser.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2026-08-06',
    dateModified: '2026-08-06',
    relatedTool: 'delete-pdf-pages',
    relatedTools: ['split-pdf', 'merge-pdf', 'reorder-pdf-pages'],
    keywords: ['delete pages from pdf', 'remove pages from pdf', 'how to delete a page in pdf', 'delete pdf pages online free', 'remove pdf page'],
    sections: [
      {
        paragraphs: [
          'A stray blank page from a scanner, a cover sheet that does not belong, an old appendix that got superseded — these are some of the most common reasons people need to delete pages from a PDF. Opening a full document editor just to remove one page is overkill. A free browser-based tool can do it in under a minute, with no software to install and no file uploaded to a server.',
        ],
      },
      {
        heading: 'How to Delete Pages from a PDF — Step by Step',
        steps: [
          'Open the Delete PDF Pages tool and click "Select File" or drag your PDF into the upload area.',
          'Wait for the page thumbnails to load — you will see every page in the document as a preview.',
          'Click each page you want to remove. Selected pages are marked so you can double-check before continuing.',
          'Review the selection carefully — a quick zoom on each thumbnail confirms you are removing the right pages.',
          'Click "Delete Pages" to generate the new PDF with the selected pages removed.',
          'Download the result. Your original file is untouched — the tool creates a brand new PDF.',
        ],
      },
      {
        heading: 'Why Not Just Print to PDF Excluding Certain Pages?',
        paragraphs: [
          'Printing to PDF with a page range is a common workaround, but it has real downsides. It flattens the document, which can strip searchable text, form fields, hyperlinks, and bookmarks. It also re-renders every page as a fresh print job, which can subtly shift fonts or image quality depending on your printer driver.',
          'Deleting pages directly, rather than printing around them, keeps the rest of the document exactly as it was — same text layer, same embedded fonts, same metadata, same links. Only the pages you chose to remove disappear.',
        ],
      },
      {
        heading: 'Deleting One Page vs. Multiple Pages vs. a Range',
        paragraphs: [
          'You are not limited to removing a single page. Click as many thumbnails as you need — a scattered set of pages (say, 2, 7, and 15) or a full contiguous range (pages 10 through 20) both work the same way: select what should go, keep everything else.',
        ],
        bullets: [
          'Single page — remove one blank or duplicate page, like a scanned cover sheet that got included by mistake.',
          'Multiple non-consecutive pages — remove several unrelated pages in one pass, such as ads or filler pages scattered through a scanned book.',
          'A full range — remove an entire outdated section, like a superseded appendix or an old pricing sheet at the back of a proposal.',
        ],
        tip: 'If you are removing more pages than you are keeping, it is often faster to use the Split PDF tool instead and extract just the pages you want to keep.',
      },
      {
        heading: 'Does Deleting a Page Change the Rest of the Document?',
        paragraphs: [
          'No. The remaining pages keep their original content, formatting, and quality — nothing about them is re-encoded or altered. Page numbers printed on the page itself (as text) will not automatically renumber, since that text was part of the original page content. If your document relies on sequential printed page numbers, use the Add Page Numbers tool afterward to regenerate them from page 1.',
          'Internal links and a table of contents that point to the deleted pages will no longer resolve correctly, since those pages no longer exist. Review any cross-references before sharing the final document if that matters for your use case.',
        ],
      },
      {
        heading: 'What If You Deleted the Wrong Page?',
        paragraphs: [
          'Because the tool always outputs a new file and never modifies your original, undoing a mistake is simple: just re-upload the original PDF and start again with the correct selection. Keep your source file until you have confirmed the result looks right — that way there is no risk of losing content permanently.',
          'This is one of the advantages of a browser-based workflow over editing a PDF "in place" with some desktop software: there is no save-over-the-original step where a mistake becomes permanent. Every run produces a fresh output file, so your source document is always available as a fallback.',
        ],
      },
      {
        heading: 'Common Reasons to Delete PDF Pages',
        paragraphs: [
          'Page deletion comes up in a surprisingly wide range of everyday situations, at work and otherwise. A few of the most common:',
        ],
        bullets: [
          'Removing blank pages left over from a two-sided scan of a document that had an odd number of sides.',
          'Cutting an outdated terms-and-conditions page before sending a contract for signature.',
          'Trimming a scanned book, textbook chapter, or magazine down to just the article or section you need.',
          'Removing a confidential internal page — pricing notes, internal comments, draft watermarks — before sharing a document externally.',
          'Deleting a duplicate page that got scanned twice by mistake, which is one of the most common scanner errors.',
          'Stripping an old cover letter or fax header page from a document before archiving it.',
          'Removing a single defective or corrupted-looking page so the rest of a large scanned batch stays usable.',
        ],
      },
      {
        heading: 'Deleting Pages vs. a Full Desktop PDF Editor',
        paragraphs: [
          'Full desktop PDF editors can delete pages too, but they typically require a paid license, a lengthy install, and — for anything beyond viewing — a subscription to unlock editing features. For a task as simple as removing a handful of pages, that is a lot of overhead.',
          'A browser-based tool skips all of that: no install, no account, no license to manage, and no software left behind on your device afterward. It is also platform-independent — the same tool works identically whether you are on Windows, macOS, Linux, Chromebook, or a tablet, since everything runs inside the browser itself rather than relying on installed software.',
        ],
      },
      {
        heading: 'Working with Large or Scanned PDFs',
        paragraphs: [
          'Scanned documents are one of the most common places extra pages sneak in — an automatic document feeder occasionally pulls two sheets at once, scans a blank interleaving page from a duplex job, or captures a stray cover sheet from the scanner tray. Because the thumbnail preview shows every page before you delete anything, it is easy to spot these errors even in a scanned batch of 50 or 100 pages, without having to open the full document just to check.',
          'For very large PDFs, thumbnail generation may take a few extra seconds while the tool renders each page in your browser. This is normal — the entire file is being processed locally on your device rather than on a server, so the time depends on your device\'s performance rather than an internet connection.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I delete a page from a PDF for free?',
        a: 'Open the Delete PDF Pages tool, upload your file, click the thumbnails of the pages you want to remove, and click "Delete Pages." The tool processes everything in your browser and the new PDF downloads directly — no watermark, no sign-up.',
      },
      {
        q: 'Can I delete multiple pages at once?',
        a: 'Yes. Select as many pages as you need — scattered pages, a contiguous range, or a mix of both — and they are all removed in a single pass when you click "Delete Pages."',
      },
      {
        q: 'Will deleting pages affect the quality of the remaining pages?',
        a: 'No. The pages you keep are untouched — same text, same images, same formatting. Only the pages you select for removal are taken out of the document.',
      },
      {
        q: 'Does deleting a page renumber the printed page numbers?',
        a: 'No. Printed page numbers are part of each page\'s content and do not automatically update. If you need clean sequential numbering after deleting pages, use the Add Page Numbers to PDF tool afterward.',
      },
      {
        q: 'Is my file uploaded to a server when I delete pages?',
        a: 'No. The Delete PDF Pages tool processes your file entirely in your browser using client-side JavaScript. Your document never leaves your device.',
      },
      {
        q: 'What if I need to remove most of the pages and keep only a few?',
        a: 'If you are keeping fewer pages than you are removing, it is usually faster to use the Split PDF tool to extract just the pages you want, rather than clicking through and deleting everything else individually.',
      },
    ],
  },

  // ── 24 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-add-page-numbers-to-pdf',
    title: 'How to Add Page Numbers to a PDF (Free, No Software)',
    metaTitle: 'How to Add Page Numbers to a PDF for Free (2026 Guide)',
    metaDescription: 'Add page numbers to a PDF in seconds — free, in your browser. Choose the position and starting number, no software or watermark required.',
    excerpt: 'A merged report, a long contract, a printed handout — none of them are easy to navigate without page numbers. Here is exactly how to add them to any PDF for free, in your browser.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2026-08-10',
    dateModified: '2026-08-10',
    relatedTool: 'add-page-numbers-pdf',
    relatedTools: ['reorder-pdf-pages', 'add-watermark-pdf', 'merge-pdf'],
    keywords: ['add page numbers to pdf', 'pdf page numbering online', 'number pdf pages free', 'how to number pages in pdf', 'insert page numbers pdf'],
    sections: [
      {
        paragraphs: [
          'A PDF without page numbers is fine on screen, but it falls apart the moment someone prints it, references "page 12" in a meeting, or tries to find their place after setting a long report down. Word processors add page numbers automatically, but once a document is exported — or merged from several source files — that numbering is gone or inconsistent. Adding page numbers back into a finished PDF should not require reopening the original file in a desktop editor. A free browser-based tool can stamp every page in seconds, with no software to install and no file uploaded to a server.',
        ],
      },
      {
        heading: 'How to Add Page Numbers to a PDF — Step by Step',
        steps: [
          'Open the Add Page Numbers to PDF tool and click "Select File" or drag your PDF into the upload area.',
          'Choose where the numbers should appear: bottom center, bottom right, or top center.',
          'Set the starting number — usually 1, but you can start higher if the PDF continues from another document.',
          'Preview the result to confirm the position and size look right on your pages.',
          'Click "Add Page Numbers" to generate the new PDF with numbering applied to every page.',
          'Download the result. Your original file is untouched — the tool creates a brand new PDF.',
        ],
      },
      {
        heading: 'Why PDFs Lose Their Page Numbers',
        paragraphs: [
          'Page numbers usually disappear or become unreliable for one of a few reasons. A Word or Google Docs file with automatic numbering keeps that numbering only as long as it stays in its native format — once exported to PDF, the numbers are burned in as flat text and cannot be edited or regenerated. If pages are later deleted, reordered, or the document is merged with another file, the printed numbers no longer match the actual page order.',
          'It is also common to receive scanned documents that never had numbering to begin with — a stack of paper run through a scanner produces a PDF with pages but no reference to where you are in the document. In both cases, the fix is the same: add fresh, sequential numbers directly to the finished PDF.',
        ],
      },
      {
        heading: 'Choosing a Position for Your Page Numbers',
        paragraphs: [
          'Where you place page numbers is mostly a matter of convention, but it does depend on the type of document:',
        ],
        bullets: [
          'Bottom center — the most common choice for reports, contracts, and academic papers. It reads naturally and does not compete with headers or footnotes.',
          'Bottom right — common in business documents and books, especially when a footer already contains other text (like a document title) on the left.',
          'Top center — useful for documents that already have a footer in use, such as a signature block or confidentiality notice at the bottom of every page.',
        ],
        tip: 'If your PDF already has a footer with a date, filename, or logo, place page numbers on the opposite side or in the header to avoid overlap.',
      },
      {
        heading: 'Numbering a PDF Merged from Multiple Files',
        paragraphs: [
          'One of the most common reasons to add page numbers is after combining several PDFs into one — a set of exhibits, a multi-chapter report, or several scanned forms stapled into a single file. Each source document may have had its own numbering (or none at all), so once merged, the page numbers no longer make sense as a whole.',
          'The fix is to add page numbers after merging, not before. Use the Merge PDF tool first to combine your files in the correct order, then run the combined PDF through the Add Page Numbers tool so every page gets one clean, sequential number from start to finish.',
        ],
      },
      {
        heading: 'Starting the Count at a Number Other Than 1',
        paragraphs: [
          'Not every PDF should start counting at page 1. A chapter that continues from a previous document, an appendix that should read "A-1, A-2..." in spirit (numerically, "101, 102..."), or a section inserted partway through a larger set all call for a custom starting number. Setting the start number lets the printed numbering match where the document actually sits within a larger set, rather than restarting from scratch.',
        ],
      },
      {
        heading: 'Does Adding Page Numbers Affect the Rest of the Document?',
        paragraphs: [
          'No. The existing content, images, and formatting on every page stay exactly as they were — the tool adds a small text stamp to each page without altering anything else. Text remains selectable and searchable, and file size increases only slightly, since a page number is just a few characters of text repeated on each page.',
          'If you already have page numbers baked into your document from before (say, part of a header exported from Word) and add new ones on top, you will end up with two sets. Check a few pages of the source PDF first — if it already has visible numbering, either skip this step or crop/cover the old numbers before adding new ones.',
        ],
      },
      {
        heading: 'Page Numbers vs. a Table of Contents',
        paragraphs: [
          'Page numbers and a table of contents solve related but different problems. Page numbers tell a reader where they are in the document; a table of contents tells them where to go. A long report benefits from both, but if you only have time for one, page numbers are almost always more useful — they work for every reader, whether they are navigating on screen, printing the document, or referencing a specific page out loud in a meeting.',
        ],
      },
      {
        heading: 'Common Situations That Call for Page Numbers',
        paragraphs: [
          'Page numbering comes up constantly in everyday document work. A few of the most common cases:',
        ],
        bullets: [
          'Printing a long report or manual so readers can keep pages in order if they are separated.',
          'Preparing a contract or legal document where clauses are referenced by page number.',
          'Combining scanned forms or exhibits into a single file for a court filing or application.',
          'Distributing a handout or workbook where a facilitator needs to say "turn to page 6."',
          'Archiving a multi-source report so every page can be cited unambiguously later.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I add page numbers to a PDF for free?',
        a: 'Open the Add Page Numbers to PDF tool, upload your file, choose a position and starting number, then click "Add Page Numbers." The tool processes everything in your browser and the new PDF downloads directly — no watermark, no sign-up.',
      },
      {
        q: 'Can I choose where the page numbers appear?',
        a: 'Yes. You can place numbers at the bottom center, bottom right, or top center of every page, depending on your document\'s existing layout.',
      },
      {
        q: 'Can I start numbering from a page other than 1?',
        a: 'Yes. Set a custom starting number if your PDF continues from another document or represents a section that should not start counting from page 1.',
      },
      {
        q: 'Will adding page numbers change anything else in my document?',
        a: 'No. The rest of each page — text, images, and formatting — stays exactly as it was. Only a small page number is added to the position you choose.',
      },
      {
        q: 'What if my PDF already has page numbers?',
        a: 'Check a few pages first. If numbers are already visible, adding new ones will stack a second number on top. In that case, either skip this step or use a page-editing tool to remove the old numbers before adding new ones.',
      },
      {
        q: 'Is my file uploaded to a server when I add page numbers?',
        a: 'No. The Add Page Numbers to PDF tool processes your file entirely in your browser using client-side JavaScript. Your document never leaves your device.',
      },
    ],
  },

  // ── 25 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-convert-powerpoint-to-pdf',
    title: 'How to Convert PowerPoint to PDF Without Losing Formatting',
    metaTitle: 'How to Convert PowerPoint to PDF (Free, No Software)',
    metaDescription: 'Convert PowerPoint to PDF for free without losing formatting — fonts, layouts, and slide order stay intact. No software, no watermark, no sign-up.',
    excerpt: 'A PowerPoint deck opened on the wrong computer can turn into a mess of shifted text and missing fonts. Converting to PDF locks the formatting in place. Here is how to do it without losing anything.',
    category: 'PDF Guide',
    readTime: '4 min read',
    datePublished: '2026-08-20',
    dateModified: '2026-08-20',
    relatedTool: 'ppt-to-pdf',
    relatedTools: ['pdf-to-ppt', 'word-to-pdf', 'excel-to-pdf'],
    keywords: ['powerpoint to pdf converter', 'convert ppt to pdf', 'powerpoint to pdf free', 'pptx to pdf online', 'how to convert powerpoint to pdf'],
    sections: [
      {
        paragraphs: [
          'A PowerPoint file looks exactly the way you built it — until it is opened on a different computer. A font that is not installed gets silently swapped for another one, text boxes shift, and a carefully aligned slide layout can fall apart. Converting PowerPoint to PDF solves this permanently: a PDF renders identically everywhere, on every device, with every font and layout locked exactly as you left it. This guide covers how to convert PowerPoint to PDF for free, in your browser, without losing formatting.',
        ],
      },
      {
        heading: 'How to Convert PowerPoint to PDF — Step by Step',
        steps: [
          'Open the PowerPoint to PDF tool and click "Select File" or drag your .pptx or .ppt file into the upload area.',
          'Wait for the file to upload — the conversion happens on a secure server that renders your slides exactly as PowerPoint would.',
          'Click "Convert to PDF" and wait a few seconds while the presentation is processed.',
          'Download the resulting PDF. Each slide becomes one page, in the original order.',
          'Open the PDF and check a few slides, especially any with custom fonts or embedded charts, to confirm everything rendered correctly.',
        ],
      },
      {
        heading: 'Why PowerPoint Files Look Different on Other Computers',
        paragraphs: [
          'PowerPoint files reference fonts, but they do not always embed them inside the file. If you designed a slide deck using a font that is not installed on the recipient\'s computer, PowerPoint quietly substitutes a default font — and that substitution can throw off line breaks, text box sizing, and overall spacing. The same applies to some transitions, animations, and linked media, which may not display consistently across different versions of PowerPoint or different operating systems.',
          'A PDF avoids all of this because it embeds the exact visual output — fonts, positioning, images, and colours — as a fixed, self-contained page. There is nothing left to reinterpret on the other end.',
        ],
      },
      {
        heading: 'Does Converting to PDF Keep Formatting Exactly the Same?',
        paragraphs: [
          'Yes, and this is the entire point of converting rather than just sending the raw .pptx file. Text, fonts, colours, images, charts, and slide layout are all preserved exactly as designed, because the conversion renders each slide visually rather than trying to recreate it from scratch.',
        ],
        bullets: [
          'Fonts — rendered exactly as shown in PowerPoint, even if the recipient does not have that font installed.',
          'Images and charts — embedded at their original position, size, and resolution.',
          'Slide backgrounds and colour themes — preserved pixel-for-pixel.',
          'Speaker notes — not included in the visible slide area by default, since they are not part of the slide itself.',
          'Animations and transitions — collapse to their final, static state, since a PDF page cannot play back motion.',
        ],
        tip: 'If a slide relies on an animation to reveal information step by step (like bullet points appearing one at a time), the PDF will only show the final, fully-revealed state of that slide.',
      },
      {
        heading: 'When Should You Convert PowerPoint to PDF?',
        paragraphs: [
          'Converting to PDF makes sense any time the presentation is being viewed rather than edited or presented live:',
        ],
        bullets: [
          'Sending a deck to a client or stakeholder who should not be able to edit the content.',
          'Submitting a presentation for a course, conference, or job application where the reviewer needs a fixed, universally viewable format.',
          'Printing handouts — a PDF prints identically everywhere, unlike a .pptx which can reflow depending on installed fonts.',
          'Archiving a finished presentation so it can be opened years later without depending on a specific version of PowerPoint.',
          'Sharing with someone who does not have PowerPoint installed — a PDF opens in any browser or PDF reader.',
        ],
      },
      {
        heading: 'What You Lose When You Convert to PDF',
        paragraphs: [
          'A PDF is not a replacement for the original file in every situation — it is a snapshot. Once converted, the content is no longer editable as slides; there are no separate text boxes to click into, no slide transitions to play, and no speaker notes visible by default. If you still need to make changes to the actual presentation, keep working from the original .pptx file and only convert to PDF once it is finished. If someone sends you a PDF and you need to get it back into an editable slide format, use the PDF to PowerPoint tool to convert it back — though be aware that converting back and forth is never perfectly lossless.',
        ],
      },
      {
        heading: 'Tips for a Clean Conversion',
        bullets: [
          'Finalize animations before converting — since a PDF only captures the end state of each slide, remove or simplify build animations that depend on being viewed one step at a time.',
          'Check embedded fonts — if your deck uses a non-standard font, confirm the slide still looks correct after conversion, since rendering happens on the server rather than your local PowerPoint installation.',
          'Flatten complex charts — charts linked to an external Excel file sometimes render more reliably if pasted as an image before conversion.',
          'Review slide numbers and footers — these carry over exactly as shown in PowerPoint, so fix any placeholder text before converting rather than after.',
          'Keep the original .pptx — always keep the source file for future edits; treat the PDF as the final, distribution-ready version.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert PowerPoint to PDF for free?',
        a: 'Open the PowerPoint to PDF tool, upload your .pptx or .ppt file, click "Convert to PDF," and download the result. It is completely free, with no watermark added and no sign-up required.',
      },
      {
        q: 'Will my fonts and layout stay the same after converting?',
        a: 'Yes. The conversion renders each slide exactly as it appears in PowerPoint, including fonts, colours, images, and layout, so nothing shifts or gets substituted the way it can when opening the raw .pptx file on a different computer.',
      },
      {
        q: 'What happens to animations and transitions when converting to PDF?',
        a: 'A PDF page is static, so animations and transitions collapse to their final state. If a slide reveals bullet points one at a time, the PDF will show the fully-revealed version of that slide.',
      },
      {
        q: 'Are speaker notes included in the PDF?',
        a: 'No, by default only the visible slide content is included in the PDF, not the speaker notes attached to each slide.',
      },
      {
        q: 'Can I convert the PDF back to an editable PowerPoint file later?',
        a: 'Yes. Use the PDF to PowerPoint tool to convert a PDF back into an editable .pptx file. Keep in mind that converting back and forth between formats is never perfectly lossless, so complex layouts may need manual touch-ups.',
      },
      {
        q: 'Is there a file size or slide limit?',
        a: 'There is no slide count limit. Very large presentations with high-resolution images or embedded video take longer to process, but there is no arbitrary cap on file size for the conversion.',
      },
    ],
  },

  // ── 26 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-crop-image-to-square',
    title: 'How to Crop an Image to a Square (Profile Pictures Done Right)',
    metaTitle: 'How to Crop an Image to a Square (Free Online Tool)',
    metaDescription: 'Crop any photo to a perfect square for free in your browser. Step-by-step guide plus tips for profile pictures, avatars, and circular crop previews.',
    excerpt: 'Profile pictures, avatars, and app icons almost always need a square photo — but most cameras shoot rectangles. Here is exactly how to crop an image to a square for free, with tips for getting the framing right.',
    category: 'Image Guide',
    readTime: '4 min read',
    datePublished: '2026-08-17',
    dateModified: '2026-08-17',
    relatedTool: 'crop-image',
    relatedTools: ['resize-image', 'compress-image', 'rotate-image'],
    keywords: ['crop image to square', 'crop image to circle', 'square profile picture', 'how to crop a photo to square', 'crop photo online free'],
    sections: [
      {
        paragraphs: [
          'Most photos come out of a phone or camera as a rectangle, but nearly every profile picture field — LinkedIn, Instagram, Slack, Zoom, Google, Discord — expects a square. Upload a rectangular photo to one of these and the platform will crop it automatically, usually cutting off exactly the part you did not want removed: half a face, the top of someone\'s head, or an important detail on the side. Cropping the image to a square yourself first means you control exactly what stays in frame.',
        ],
      },
      {
        heading: 'How to Crop an Image to a Square — Step by Step',
        steps: [
          'Open the Crop Image tool and click "Select File" or drag your photo into the upload area.',
          'Choose the 1:1 (square) aspect ratio preset from the ratio options.',
          'Drag the crop box to position it over the part of the image you want to keep — center faces slightly above the middle for profile pictures.',
          'Resize the crop box by dragging its corners if you need to include more or less of the surrounding image.',
          'Click "Crop" to apply, then download the square image.',
        ],
      },
      {
        heading: 'Cropping to a Square vs. Cropping to a Circle',
        paragraphs: [
          'Most platforms that display a "circular" profile picture — Slack, Zoom, Google, Discord — actually still store and expect a square image file underneath. The platform applies the circular mask automatically when it displays your photo; you almost never upload an actual circle-shaped file. This means the right move is always to crop to a square, not to try to export a literal circle cutout.',
          'The one thing to watch for: because the corners of a square get hidden once a circular mask is applied, keep the subject centered and leave a little breathing room around the edges. A tightly cropped square that fills the frame edge-to-edge can end up with the top of the head or shoulders clipped once it is rounded off.',
        ],
      },
      {
        heading: 'Framing Tips for Profile Pictures',
        bullets: [
          'Center the face slightly above the vertical middle of the square — profile pictures are almost always viewed small, and a face centered too low looks cropped at the chin.',
          'Leave some space above the head rather than cropping tight to the hairline — this avoids an awkward, cramped look at small sizes.',
          'Avoid busy backgrounds when possible; at thumbnail size (many avatars render under 100px), background clutter reads as visual noise rather than context.',
          'If the original photo is landscape and the subject is off to one side, crop around the subject rather than the center of the frame — the square tool lets you drag the crop box anywhere, not just the middle.',
        ],
        tip: 'When in doubt, zoom out slightly rather than in. It is easy to crop a square image tighter later; you cannot add back detail that got cut off the first time.',
      },
      {
        heading: 'What Size Should a Square Profile Picture Be?',
        paragraphs: [
          'Most platforms accept anywhere from 200×200 to 1000×1000 pixels for profile pictures and will resize automatically on upload, but starting with a reasonably large square avoids the photo looking soft after the platform\'s own compression. A safe target is 512×512 pixels — large enough to look sharp on high-resolution displays, small enough to upload instantly.',
          'If your cropped square comes out larger or smaller than you need, use the Resize Image tool afterward to hit an exact pixel dimension without affecting the crop you already chose.',
        ],
      },
      {
        heading: 'Does Cropping Reduce Image Quality?',
        paragraphs: [
          'No — cropping only removes pixels outside the selected area; it does not resample or recompress the pixels that remain. The cropped region keeps its original resolution and detail. Quality loss during this workflow usually comes from a separate step, like heavy JPG compression on export — use the Compress Image tool afterward only if file size is a concern, and keep the quality setting high for a photo that will be displayed at profile-picture size.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I crop a photo to a square for free?',
        a: 'Use the Crop Image tool on this page. Upload your photo, select the 1:1 square aspect ratio, position the crop box over the part of the image you want to keep, and click "Crop." The tool works entirely in your browser and is free with no watermark.',
      },
      {
        q: 'How do I make a circular profile picture?',
        a: 'Crop the image to a square first — platforms like Slack, Zoom, and Google apply the circular mask automatically once you upload a square image. You do not need to export an actual circle-shaped file.',
      },
      {
        q: 'What is the best size for a square profile picture?',
        a: '512×512 pixels is a safe default — sharp enough for high-resolution displays without being unnecessarily large. Most platforms accept anywhere from 200×200 up to 1000×1000 and will resize automatically.',
      },
      {
        q: 'Why does my profile picture look cropped weirdly after uploading?',
        a: 'If you upload a rectangular photo directly, the platform crops it to a square automatically, often cutting off the top of the head or the sides of the frame. Crop the image to a square yourself first so you control exactly what stays visible.',
      },
      {
        q: 'Does cropping an image reduce its quality?',
        a: 'No. Cropping only removes the pixels outside the selected area — the pixels that remain keep their original resolution and detail. It does not resample or recompress the image.',
      },
      {
        q: 'Is my photo uploaded to a server when I crop it?',
        a: 'No. The Crop Image tool processes your photo entirely in your browser. Your image is never uploaded or stored anywhere.',
      },
    ],
  },

  // ── 27 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-compress-multiple-images-at-once',
    title: 'How to Compress Multiple Images at Once (Batch Compression, Free)',
    metaTitle: 'How to Compress Multiple Images at Once for Free',
    metaDescription: 'Compress multiple images at once, free and in your browser. Batch-shrink JPG, PNG, and WebP files and download them all as a ZIP in seconds.',
    excerpt: 'Compressing photos one at a time does not scale past a handful of files. Here is exactly how to compress multiple images at once, for free, and download the results as a single ZIP.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-08-24',
    dateModified: '2026-08-24',
    relatedTool: 'bulk-image-compressor',
    relatedTools: ['compress-image', 'resize-image', 'png-to-jpg'],
    keywords: ['compress multiple images at once', 'bulk image compressor', 'batch compress images free', 'compress images in bulk', 'zip compress photos'],
    sections: [
      {
        paragraphs: [
          'A single oversized photo is a minor annoyance. A folder of 40 of them — from a product shoot, a wedding gallery, or a batch of screenshots — is a real problem, especially if you need to upload them somewhere with a size limit or just want your website to load faster. Compressing images one at a time through a single-file tool does not scale. What you need is a bulk image compressor: upload a whole batch, compress them all with one setting, and download everything at once as a ZIP.',
        ],
      },
      {
        heading: 'How to Compress Multiple Images at Once — Step by Step',
        steps: [
          'Open the Bulk Image Compressor tool and drag in all the images you want to compress, or click "Select Files" to choose up to 20 at a time.',
          'Choose a quality level that applies to the whole batch.',
          'Click "Compress All" — each image is processed entirely in your browser.',
          'Review the before-and-after file sizes for each image in the results list.',
          'Click "Download All as ZIP" to get every compressed image in one file, or download individual images if you only need a few.',
        ],
      },
      {
        heading: 'Why Batch Compression Beats Compressing One at a Time',
        paragraphs: [
          'Compressing images individually works fine for one or two files, but the moment you have a folder of ten, twenty, or more, it becomes a repetitive chore — upload, wait, download, repeat. A batch compressor removes that repetition entirely. You set the quality once, upload the whole folder, and every image is processed using the same settings, so the results stay consistent across the set.',
          'This matters most when the images need to look uniform — a product catalog, a set of blog thumbnails, or a client gallery all benefit from every photo being compressed to a similar quality level, rather than each one being eyeballed separately.',
        ],
      },
      {
        heading: 'Which Quality Setting Should You Use for a Batch?',
        paragraphs: [
          'The right setting depends on what the images are for, but for a mixed batch it is usually safest to pick one setting that works for the "worst case" image in the set — a photo with fine detail or gradients needs a slightly higher quality than a flat-color screenshot to avoid visible artifacts.',
        ],
        bullets: [
          'Web and email use — a quality setting around 70–80% typically cuts file size by half or more with no visible difference at normal viewing sizes.',
          'Product photography or portfolios — use a higher quality setting (85–95%) to preserve fine detail, since these images are often viewed zoomed in.',
          'Internal use, thumbnails, or archives where storage matters more than sharpness — a lower setting (50–65%) gets the smallest files.',
        ],
        tip: 'If your batch mixes photos and screenshots or graphics, consider compressing them in two separate batches at different quality levels rather than forcing one setting on both.',
      },
      {
        heading: 'What Happens to Different File Formats in a Batch?',
        paragraphs: [
          'A bulk compressor typically handles JPG, PNG, and WebP files together in the same batch, but the way each format shrinks is different. JPG files compress the most dramatically since JPG compression is designed around adjustable quality loss. PNG files compress less aggressively because PNG is lossless by design — a bulk PNG compressor mainly optimizes the file\'s internal encoding rather than discarding image data, so the size reduction is smaller but the image stays pixel-identical.',
          'If your batch is mostly PNG screenshots or graphics and file size is the priority, converting them to JPG or WebP first (using the PNG to JPG tool) before compressing will usually get you a much smaller result than compressing the PNGs directly, as long as the images do not need transparency.',
        ],
      },
      {
        heading: 'Does Batch Compression Resize the Images Too?',
        paragraphs: [
          'No — compression and resizing are two different operations. A batch compressor reduces file size by adjusting image quality and encoding, but keeps the original pixel dimensions of every photo. If your images are also larger than you need in terms of width and height (for example, 4000px-wide camera photos being used at 800px on a website), resizing them down first with the Resize Image tool will shrink file size even further, since fewer total pixels means less data to compress.',
          'For the smallest possible batch of web-ready images, the most effective order is: resize to the dimensions you actually need, then compress.',
        ],
      },
      {
        heading: 'Common Situations for Batch Image Compression',
        bullets: [
          'Preparing a full product catalog or gallery for a website launch.',
          'Shrinking a folder of camera photos before uploading them to a portfolio or CMS with a total storage limit.',
          'Compressing screenshots from a bug report or documentation set before attaching them to an email or ticket.',
          'Getting an event or wedding photo gallery down to a shareable size for clients.',
          'Cleaning up a phone\'s camera roll backup before uploading it to cloud storage with limited free space.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many images can I compress at once?',
        a: 'The Bulk Image Compressor supports up to 20 images per batch. If you have more, run them through in a few batches — each one still processes and downloads in seconds since everything happens in your browser.',
      },
      {
        q: 'Can I compress JPG, PNG, and WebP files in the same batch?',
        a: 'Yes. You can mix formats in one upload and the tool compresses each file appropriately. Keep in mind PNG files shrink less than JPG or WebP since PNG compression is lossless by design.',
      },
      {
        q: 'How do I download all the compressed images at once?',
        a: 'After compression finishes, click "Download All as ZIP" to get every compressed image bundled into a single ZIP file. You can also download individual images from the results list if you only need a few.',
      },
      {
        q: 'Will batch compression make all my images look identical in quality?',
        a: 'They will all use the same quality setting, but the visual result can vary slightly by image — photos with fine detail or gradients show compression more than flat-color graphics at the same setting. Preview a few results before downloading the full batch if quality is critical.',
      },
      {
        q: 'Should I resize images before or after compressing them in bulk?',
        a: 'Resize first, then compress. Reducing the pixel dimensions of an oversized image removes far more data than compression alone can, so resizing to the size you actually need before running the batch compressor gets you the smallest possible files.',
      },
      {
        q: 'Are my images uploaded to a server when I compress them in bulk?',
        a: 'No. The Bulk Image Compressor processes every file entirely in your browser using client-side JavaScript. Your images are never uploaded anywhere, even when compressing a full batch.',
      },
    ],
  },

  // ── 28 ─────────────────────────────────────────────────────────────────────
  {
    slug: 'convert-svg-to-png',
    title: 'How to Turn an SVG into a PNG at the Right Size',
    metaTitle: 'How to Turn an SVG into a PNG with a Custom Size',
    metaDescription: 'Turn an SVG logo or icon into a PNG in your browser. See how to keep its proportions, choose a pixel size, and check the white background.',
    excerpt: 'Export a logo or icon as a PNG at the dimensions your project needs. Follow a worked example to keep the original proportions and check the background.',
    category: 'Image Guide',
    readTime: '5 min read',
    datePublished: '2026-08-31',
    dateModified: '2026-12-04',
    relatedTool: 'svg-to-png',
    relatedTools: ['png-to-svg', 'resize-image', 'compress-image'],
    keywords: ['convert svg to png', 'svg to png converter', 'svg to png online free', 'how to convert svg to png', 'svg to raster image'],
    sections: [
      {
        paragraphs: [
          'SVG is the format designers and developers reach for first — logos, icons, and illustrations all stay crisp at any size because the file is drawn from math, not pixels. The problem shows up the moment you need to use that file somewhere else. A CMS image field, a social media upload, an email signature, or an old design tool will often reject an .svg outright and only accept a JPG or PNG. Converting SVG to PNG solves that in seconds, and unlike most raster conversions, you get to choose exactly how sharp the result is.',
        ],
      },
      {
        heading: 'SVG vs PNG: What Is Actually Different',
        paragraphs: [
          'An SVG (Scalable Vector Graphic) stores an image as a set of shapes, paths, and coordinates — instructions for how to draw the picture, not the picture itself. That is why an SVG logo looks identical on a phone screen and a billboard: it is redrawn at whatever size is needed, with no loss of sharpness.',
          'A PNG is a fixed grid of pixels. Export at the width and height you need so you can use the PNG without enlarging it afterward.',
        ],
      },
      {
        heading: 'How to Convert SVG to PNG — Step by Step',
        steps: [
          'Open the SVG to PNG tool and drag in your .svg file, or click to browse and select it.',
          'Leave both size fields blank to use the SVG dimensions, or enter both width and height in pixels to resize it.',
          'Click "Convert to PNG". The file is rendered in your browser.',
          'Download the PNG, then open it to check the dimensions and background.',
        ],
      },
      {
        heading: 'Export a square logo at 512 × 512 pixels',
        paragraphs: [
          'For a 128 × 128 SVG logo, enter 512 in both the Width and Height fields. Download the PNG and open its file properties to confirm the dimensions. For a rectangular logo, add padding on a square artboard in your design editor first so the lettering keeps its proportions.',
        ],
      },
      {
        heading: 'Choosing the Right Output Resolution',
        paragraphs: [
          'For a logo that measures 200 × 100 in the SVG, enter 400 for Width and 200 for Height to export at twice the size. Changing only Width leaves Height at 100, so the PNG would be 400 × 100 instead.',
        ],
        bullets: [
          'Web icons and favicons — export at the exact pixel size the platform requires, commonly 32×32, 64×64, or 512×512.',
          'App store or social profile icons — check the platform\'s exact requirement first; most want a specific square size like 1024×1024.',
          'Retina or high-DPI displays — export at 2x or 3x the display size so the image stays sharp on modern screens.',
          'Print or large-format use — export at a high pixel size (2000px+ on the longest side) since PNG cannot be scaled up cleanly after the fact.',
        ],
        tip: 'Keep the SVG as your master copy. Export it again when you need a PNG at a different size.',
      },
      {
        heading: 'Why the PNG Has a White Background',
        paragraphs: [
          'PNG supports transparency, but this converter renders the SVG on white. Check the corners of the output if you plan to place the logo on a coloured background. For a transparent PNG, export the original SVG with a transparent background in your design editor.',
        ],
      },
      {
        heading: 'Common Reasons to Convert SVG to PNG',
        bullets: [
          'Uploading a logo to a platform, CMS, or form field that only accepts JPG or PNG.',
          'Attaching an icon or graphic to an email, where SVG support is inconsistent across email clients.',
          'Using a vector illustration inside a tool like PowerPoint or an older version of Photoshop that renders SVGs unreliably.',
          'Sharing a graphic on social media, where every major platform expects a raster image, not a vector file.',
          'Generating app icons, favicons, or thumbnail images that need one fixed, predictable pixel size.',
        ],
      },
      {
        heading: 'What Happens to Gradients, Fonts, and Filters?',
        paragraphs: [
          'Modern SVG to PNG converters render the file the same way a browser would, so gradients, drop shadows, blend modes, and clipping paths all carry over correctly. The one thing to watch is text: if an SVG references a custom font by name rather than embedding it, and that font is not installed on the device doing the conversion, the text may render in a fallback font instead. Design tools that export SVGs (Figma, Illustrator, Sketch) usually convert text to paths on export specifically to avoid this, which is worth checking if a logo or wordmark looks slightly off after conversion.',
          'If your SVG was hand-written or edited in a code editor rather than exported from a design tool, it is worth opening it in a browser tab first to confirm it renders the way you expect before converting — any rendering issue in the browser will carry over to the PNG.',
        ],
      },
      {
        heading: 'Does Converting to PNG Lose Any Quality?',
        paragraphs: [
          'Not at the resolution you export to. Because the SVG is rendered fresh at your chosen pixel dimensions, the resulting PNG is as sharp as any other image at that size — there is no compression artifact or blur introduced by the conversion itself. The only way to lose quality is to pick too small a size initially and then try to enlarge the PNG afterward, which is a limitation of raster images generally, not of this specific conversion.',
          'If you need the image at several different sizes — say, a favicon and a large hero image — it is worth converting the same SVG twice at two different resolutions rather than resizing one PNG up and down.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I convert an SVG to PNG for free?',
        a: 'Use the SVG to PNG tool. Upload your .svg file, set the output width and height in pixels, and click Convert. The PNG downloads directly from your browser — no sign-up, no watermark, and no file uploaded to a server.',
      },
      {
        q: 'What size should I choose when converting SVG to PNG?',
        a: 'Match the pixel dimensions required by the site or app. To keep the SVG proportions, multiply its width and height by the same amount.',
      },
      {
        q: 'Will the converted PNG keep a transparent background?',
        a: 'This converter fills transparent areas with white. To keep transparency, open the SVG in a design editor and export a PNG with a transparent background.',
      },
      {
        q: 'Does converting SVG to PNG reduce image quality?',
        a: 'No, not at the resolution you choose. The SVG is rendered fresh at your specified pixel dimensions, so the PNG is fully sharp at that size. Quality loss only happens if you enlarge the PNG afterward beyond its exported size.',
      },
      {
        q: 'Can I convert multiple SVG files to PNG at once?',
        a: 'Convert one SVG at a time. The tool accepts files up to 50 MB, and available browser memory can limit large exports.',
      },
      {
        q: 'Is my SVG file uploaded to a server when I convert it?',
        a: 'No. The SVG to PNG tool renders and converts your file entirely in your browser using client-side JavaScript. Your file never leaves your device.',
      },
    ],
  },

  // ── passport photo ─────────────────────────────────────────────────────────
  {
    slug: 'how-to-make-passport-size-photo-at-home',
    title: 'How to Make a Passport Size Photo at Home (Right Size, White Background)',
    metaTitle: 'How to Make a Passport Size Photo at Home (Free Guide)',
    metaDescription: 'Make a passport size photo at home: pick your country size, set a white background, and download a 300 DPI photo or a ready-to-print sheet.',
    excerpt: 'You can make a passport or visa photo from a phone picture in a few minutes. Here is how to take a usable portrait, pick the right size, fix the background and print several copies.',
    category: 'Image Guide',
    readTime: '10 min read',
    datePublished: '2026-11-15',
    dateModified: '2026-11-15',
    relatedTool: 'passport-photo-maker',
    relatedTools: ['crop-image', 'resize-image', 'remove-background'],
    keywords: ['how to make a passport size photo at home', 'passport size photo at home', 'make passport photo from phone', 'passport photo white background', 'print passport photos at home'],
    sections: [
      {
        paragraphs: [
          'To make a passport size photo at home, take a sharp, evenly lit, front-facing portrait with your phone, upload it to the free Passport Photo Maker, choose your country size and background colour, and download the 300 DPI result. For paper copies, create a print sheet and print it at 100% scale.',
          'Three things decide whether the result is usable: a clean source picture, the correct dimensions for your document, and a plain background. All three are doable with a phone and a browser. Always check the rules of the authority that issues your document, though. Head size, background colour and glasses rules differ by country and change over time, so treat any tool, including this one, as a helper rather than a guarantee of acceptance.',
        ],
      },
      {
        heading: 'When and Why You Need to Make Your Own Passport Photo',
        paragraphs: [
          'Most people reach for a photo booth or a shop, and that is still the safest route when an application is high-stakes. Making your own makes sense in several common situations, and knowing which one you are in tells you which output to create.',
        ],
        bullets: [
          'Online applications and renewals: many portals ask for a digital upload, often with a file size cap, so you need a single JPG rather than a printed sheet.',
          'Visa applications: Schengen, Chinese and Canadian visas each use a different size, and a shop may not stock the exact dimensions.',
          'Multiple copies: school, exam, employer and bank forms often want two to eight small prints. A single sheet is cheaper than several booth sessions.',
          'Children and babies: it is easier to wait for a calm moment at home than to book a studio slot.',
          'Convenience and cost: you avoid travel, and you can retake the shot as often as you like until it is right.',
        ],
        tip: 'Decide the output before you start. An online upload needs one JPG, possibly under a size limit. A paper form needs a print sheet. You can make both from the same source photo.',
      },
      {
        heading: 'Make the Photo Step by Step',
        steps: [
          'Open the Passport Photo Maker and drop in your portrait (JPG, PNG or WebP, up to 50 MB).',
          'Choose the country or document size. The tool looks for your face on your device and positions the crop automatically; if no face is found it tells you, and you can position the photo by hand.',
          'Pick a background: white, off-white, light blue, light grey, a custom colour, or keep the original. Replacing the background needs a clear, front-facing person in the picture.',
          'Fine-tune the framing by dragging the preview and using the zoom slider (0.5× to 3×). The tool shows an approximate head-height guide for the size you chose.',
          'If the application sets a file size limit, choose a maximum (50, 100, 240 or 500 KB), then click Create photo and download the JPG.',
          'To print at home or at a shop, pick a 4×6 in or A4 sheet, click Create print sheet, and download the JPG or PDF with several copies laid out.',
        ],
      },
      {
        heading: 'Sizes, Pixels and Print Sheets: Reference',
        paragraphs: [
          'The Passport Photo Maker includes five presets, each exported at 300 DPI. The pixel size below is what the tool produces, and the head range is the approximate chin-to-crown guide it shows for each preset. These are guidance values built into the tool, not official requirements.',
        ],
        bullets: [
          'US 2×2 in: 600×600 px, head guide about 50–69% of the photo height.',
          'UK / EU / India / Pakistan 35×45 mm: 413×531 px, head guide about 71–80%.',
          'Schengen visa 35×45 mm: 413×531 px, head guide about 71–80%.',
          'Canada 50×70 mm: 591×827 px, head guide about 44–51%.',
          'China 33×48 mm: 390×567 px, head guide about 58–69%.',
          'Backgrounds: white, off-white, light blue, light grey, custom colour, or keep the original.',
          'File size limits for a single photo: no limit, 50, 100, 240 or 500 KB.',
          'Print sheets: 4×6 in or A4, downloadable as JPG or PDF, with photos placed edge to edge and thin grey cut lines between them.',
        ],
        tip: 'If your document needs a size that is not in the list, make the closest photo here and then adjust it with the Crop Image or Resize Image tool.',
      },
      {
        heading: 'How Many Photos Fit on a Sheet',
        paragraphs: [
          'The sheet maker tries both portrait and landscape and places as many copies as fit, edge to edge, with thin grey cut lines between them. A 4×6 in sheet has no border because photo labs print 4×6 borderless; A4 keeps a 5 mm border because home printers cannot print right to the edge. The counts below follow from those layout rules.',
        ],
        bullets: [
          '35×45 mm (UK, EU, India, Pakistan, Schengen): 8 copies on 4×6 in, 32 on A4.',
          'US 2×2 in: 6 copies on 4×6 in, 15 on A4.',
          'Canada 50×70 mm: 4 copies on 4×6 in, 12 on A4.',
          'China 33×48 mm: 9 copies on 4×6 in, 32 on A4.',
        ],
      },
      {
        heading: 'Hitting a File Size Limit for Online Applications',
        paragraphs: [
          'Online portals often cap uploads at a few hundred kilobytes. Choosing a limit in the tool lowers the JPG quality until the file fits. If quality alone is not enough, the tool reduces the pixel dimensions and tells you the new size, so check that the portal still accepts it. If the limit cannot be reached at all, you will see a message saying so.',
          'Smaller limits cost more detail. A 240 KB or 500 KB target usually keeps the standard pixel size, while 50 KB is a tight budget and is the one most likely to trigger the dimension reduction. Start with the highest limit the portal allows rather than the lowest.',
        ],
      },
      {
        heading: 'Common Mistakes and How to Fix Them',
        paragraphs: [
          'Most rejected or poor-looking photos come from a handful of repeat problems. Each has a quick fix.',
        ],
        bullets: [
          'The tool says no face was found: the face may be too small, turned away or in shadow. Retake the photo facing the camera in better light, or position the photo by hand with zoom and drag.',
          'The background will not change and you see "No person detected": the cut-out needs a clear, front-facing person. Retake the picture with your head and shoulders fully in frame, or choose Keep original and use a plain wall instead.',
          'Rough or haloed hair edges after background replacement: check the preview at full size. A plain, evenly lit wall behind you gives the cleanest edges, and a background that contrasts with your hair helps.',
          'Shadows on one side of the face: you were lit from the side. Face the window directly or add a second light source in front.',
          'Printed photo is the wrong size: your printer scaled the page. Turn off "fit to page" or "shrink to fit", print at 100%, and measure one photo with a ruler before cutting.',
          'Photo is blurry or pixelated: the source was too small or digitally zoomed. The tool caps very large images at 2,400 px on the longest side for speed, so a normal phone picture is more than enough, but a tiny or heavily cropped one is not.',
          'File rejected for size: choose a lower limit in the tool, or see whether the portal specifies a minimum pixel size that a very small limit pushes below.',
        ],
      },
      {
        heading: 'Printing Passport Photos at Home',
        paragraphs: [
          'Print the sheet at 100% scale, with "fit to page" or "shrink to fit" switched off, on glossy or good-quality photo paper. Measure one printed photo with a ruler before cutting the rest. If it is not the right size, your printer settings scaled it.',
          'The PDF download is the easiest to print accurately, because the page is already set to the sheet size. Cut along the thin grey guide lines, and trim just inside them so no line shows on the finished photo.',
        ],
      },
      {
        heading: 'Tips for the Best Result',
        paragraphs: ['The editing step cannot fix a bad original: the tool finds your face, crops and swaps the background, but it cannot remove a harsh shadow or sharpen a blurry shot. Most of the quality is decided when you take the picture.'],
        bullets: [
          'Stand facing a window or other soft light so there are no shadows on your face or behind you.',
          'Have someone hold the camera at eye level, a little way back, so your face is centred and your shoulders are visible.',
          'Look straight at the lens with a neutral expression, mouth closed and eyes open; remove glasses if your country forbids them and pull hair back from your face.',
          'Stand a step in front of a plain, light wall; the background tool copes better with an uncluttered scene.',
          'Choose the size first and fine-tune the framing afterwards, because changing the size re-runs the automatic face placement.',
          'Take several shots and pick the sharpest one with the most neutral expression.',
          'Shoot in daylight near a window rather than using the flash, which flattens the face and creates a harsh shadow on the wall.',
          'Keep your head level and your shoulders square to the camera; a tilted head will look tilted in the crop.',
          'Check the head-size guide shown for your chosen preset and use the zoom slider if the face looks too big or too small.',
          'Choose the background colour your authority asks for, and compare the preview with their sample photo.',
          'Download the single photo as well as the sheet. You will often need the digital file later for a renewal or an online form.',
        ],
        tip: 'Keep the original, unedited portrait. If a rule changes or an application is rejected, you can remake the photo in a minute instead of retaking it.',
      },
      {
        heading: 'Privacy',
        paragraphs: [
          'The face detection, background replacement and file creation run in your browser, and the page states that nothing is uploaded. Background replacement loads a small model file (about 0.3 MB) from the site the first time you use it, which is why the first background change takes a moment.',
        ],
      },
      {
        heading: 'Related Tasks',
        paragraphs: [
          'A few other tools help when your photo needs something the maker does not do directly.',
        ],
        bullets: [
          'Use the Crop Image tool to trim a photo to an exact custom size not in the preset list.',
          'Use the Resize Image tool to set exact pixel dimensions for a portal that asks for them.',
          'Use the Remove Background tool when you want a transparent cut-out of yourself to reuse elsewhere.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I make a passport photo with my phone?',
        a: 'Yes. Take a front-facing, evenly lit portrait, upload it to the Passport Photo Maker, choose your country size and download the result. Whether it is accepted depends on your issuing authority, so check their rules.',
      },
      {
        q: 'How do I get a white background for a passport photo?',
        a: 'Select White in the Background options. The tool cuts out the person on your device and fills the background with white. A plain, evenly lit original gives the cleanest edges, and you should check hair edges in the preview before downloading.',
      },
      {
        q: 'What size is a passport photo in pixels?',
        a: 'At 300 DPI, a US 2×2 in photo is 600×600 px and the 35×45 mm size is 413×531 px. Canada 50×70 mm is 591×827 px and China 33×48 mm is 390×567 px. The tool shows the exact pixel size for the preset you choose.',
      },
      {
        q: 'How do I make a passport photo under 100 KB?',
        a: 'Choose the 100 KB limit before creating the photo. The tool lowers the JPG quality to fit, and if it has to shrink the dimensions it tells you the new size. Check that the portal still accepts that size.',
      },
      {
        q: 'How do I print several passport photos on one page?',
        a: 'Use Create print sheet with a 4×6 in or A4 layout, then download the JPG or PDF. For 35×45 mm photos that gives 8 copies on 4×6 in or 32 on A4. Print at 100% scale and cut along the guides.',
      },
      {
        q: 'Can I use a different background colour, such as blue?',
        a: 'Yes. Besides white and off-white you can pick light blue, light grey or any custom colour. Use the colour your authority specifies, since the tool cannot know which one your country requires.',
      },
      {
        q: 'Is my photo uploaded anywhere?',
        a: 'No. Face detection, background replacement and file creation run in your browser. The only thing downloaded is a small background model of about 0.3 MB the first time you replace a background.',
      },
      {
        q: 'Will my photo be accepted?',
        a: 'We cannot guarantee that. The head-size guide is approximate, and requirements vary by country and change over time. Check the official guidance of the authority before you submit.',
      },
    ],
  },

  // ── compress image to 100kb ──
  {
    "slug": "how-to-compress-image-to-100kb",
    "title": "How to Compress an Image to 100KB (or 50KB, 20KB) Without Ruining It",
    "metaTitle": "How to Compress an Image to 100 KB and Keep It Readable",
    "metaDescription": "Get a JPG, PNG or WebP under 100KB for upload forms. Learn what to change first, how target-size compression works, and how to fix common failures.",
    "excerpt": "Upload forms often reject photos over 100KB, 50KB or 20KB. Here is how to hit an exact size limit, what the tool trades off, and what to do when it will not fit.",
    "category": "Image Guide",
    "readTime": "8 min read",
    "datePublished": "2026-11-16",
    "dateModified": "2026-12-07",
    "relatedTool": "compress-image",
    "relatedTools": [
      "resize-image",
      "png-to-jpg",
      "image-to-webp"
    ],
    "keywords": [
      "how to compress an image to 100kb",
      "compress image to 100kb",
      "reduce image size to 100kb",
      "compress image to 50kb",
      "compress image to 20kb",
      "compress image to 200kb",
      "reduce image size in kb"
    ],
    "sections": [
      {
        "heading": "How do you compress an image to 100KB?",
        "paragraphs": [
          "Open the Compress Image tool, switch to the \"To target size\" tab, pick the 100 KB preset and press the button. The tool searches for the highest JPEG or WebP quality that still fits under the limit, and only shrinks the pixel dimensions if even its lowest quality setting is too big.",
          "The same steps work for 20 KB, 50 KB, 200 KB, 500 KB and 1 MB, or for any custom number of kilobytes you type in. Processing happens in your browser, so the photo is not uploaded to our servers to be compressed."
        ]
      },
      {
        "heading": "When do you need an image under a fixed KB limit?",
        "paragraphs": [
          "Most of these limits come from government and exam portals, job applications, university admissions and bank KYC forms. They were designed around old storage constraints and still reject anything over the cap with a vague \"file too large\" message.",
          "The sizes you will meet most often are below. Always read the portal text, because the same form can ask for a different cap on the photo and the signature."
        ],
        "bullets": [
          "Passport-style photos and ID uploads: usually 20 KB to 100 KB.",
          "Signature images on application forms: often 10 KB to 50 KB.",
          "Scanned certificates and proof documents: commonly 100 KB to 500 KB.",
          "Email attachments and CMS uploads: typically 1 MB to 2 MB.",
          "Profile pictures on internal HR or school systems: often 100 KB to 200 KB."
        ]
      },
      {
        "heading": "How to compress an image to a target size, step by step",
        "steps": [
          "Open Compress Image on pdfandimage.com and drop in your JPG, PNG or WebP file. The picker accepts files up to 50 MB.",
          "Click the \"To target size\" tab, then choose a preset (20, 50, 100, 200, 500 KB or 1 MB) or type your own number in the Target file size box.",
          "If your file is a PNG, choose the output format: JPG (white background) or WebP (keeps transparency). PNG is lossless, so it has to change format to reach a small size.",
          "Click the Compress to button. The original and new sizes are shown side by side, plus the new pixel dimensions if the image had to be shrunk.",
          "Download the result and check it at the size it will be used. If the tool says it could not reach the target, read the note, it reports the smallest size it achieved."
        ],
        "tip": "Aim a little under the cap, for example 95 KB for a 100 KB limit. Some portals count 1 KB as 1,024 bytes and some as 1,000. The tool targets the decimal figure, which fits under both, but a small margin avoids surprises."
      },
      {
        "heading": "Use the right target for the form: 20 KB or 200 KB",
        "paragraphs": [
          "For a form with a 200 KB maximum, choose the 200 KB preset and use the least aggressive result that fits. Check text and fine details at full size before uploading a scan or screenshot.",
          "For a small photo with a 20 KB maximum, check the required dimensions and format first. Start with the original, crop empty space if the form allows it, select the 20 KB preset, and confirm the downloaded file meets every requirement. If the form lists a minimum file size, check that too."
        ]
      },
      {
        "heading": "How target-size compression actually works",
        "paragraphs": [
          "Knowing what the tool does helps you predict the result. For JPG and WebP it encodes the image at several quality levels and keeps the highest one that is still within your limit. It never picks a lower quality than it needs.",
          "If the image is still too large even at the lowest quality, the tool reduces the dimensions in 15% steps and tries again, up to fourteen times. This is the trade-off to watch: a very large photo squeezed into 20 KB will end up with noticeably fewer pixels, and the result card shows the new width and height when that happens.",
          "If the file is already under your target, it is returned unchanged. That is intentional: re-encoding a file that already fits would only lose detail."
        ]
      },
      {
        "heading": "Reference: what size is realistic for what image?",
        "paragraphs": [
          "File size depends on pixel count, how detailed the picture is, and the format. These are rules of thumb, not guarantees, because every photo compresses differently."
        ],
        "bullets": [
          "Flat images (signatures, scans of white paper with black ink, logos) compress very well, so 20 KB is usually achievable at normal dimensions.",
          "Detailed photos (hair, foliage, textured walls) need more bytes. A 12-megapixel phone photo will almost certainly be downscaled to hit 50 KB or less.",
          "JPG is the safest format for portals. WebP is often smaller at the same visual quality, but many government forms still reject it.",
          "PNG converted to JPG loses transparency; transparent areas become white. Use WebP if you need transparency kept.",
          "A passport photo at roughly 413 x 531 pixels (35 x 45 mm at 300 DPI) commonly lands near 40 to 100 KB as a JPG."
        ]
      },
      {
        "heading": "Common mistakes and how to fix them",
        "paragraphs": [
          "Most failed uploads come down to a handful of causes. Work through them in this order."
        ],
        "bullets": [
          "The tool says it could not reach the target. Your goal is too small for that image content. Raise the target a little (for example 50 KB to 80 KB), or first crop away empty borders so fewer pixels have to be stored.",
          "The result looks blurry. The tool had to reduce pixel dimensions. Resize the photo to the exact dimensions the form asks for before compressing, so quality is not spent on pixels the portal will throw away.",
          "The portal still rejects the file. Check the file type, not only the size. Some forms accept only JPG, and some reject WebP. If a form wants a .jpg extension, choose JPG output.",
          "You compressed a screenshot and it looks fuzzy around text. Text and sharp edges show JPEG artefacts quickly. Try a higher target size, or keep the screenshot as PNG if the limit allows.",
          "You compressed the same file three times. Each pass of lossy compression removes detail permanently. Always go back to the original and compress once to the final target.",
          "The photo is rotated after upload. Some portals ignore the rotation flag stored by phone cameras. Rotate the image so it looks right before you compress it."
        ]
      },
      {
        "heading": "Quality-slider mode versus target-size mode",
        "paragraphs": [
          "The same tool has a \"By quality\" tab with a slider from 10% to 100%, defaulting to 80%. That mode applies one quality setting and does not aim at a number of kilobytes, and it also limits the longest side to 1920 pixels. Use it when you simply want a lighter file for sharing or a website, and you do not have a hard limit.",
          "Use \"To target size\" whenever a form states a maximum. Guessing a quality value and retrying takes far longer than letting the tool search for the best fit."
        ]
      },
      {
        "heading": "Tips for the best result at a small size",
        "paragraphs": [
          "Spend your bytes where they matter. These habits give noticeably better pictures at 100 KB and below."
        ],
        "bullets": [
          "Crop first. A tight crop on the face or document removes pixels you do not need.",
          "Resize to the required dimensions before you compress, not after.",
          "Start from the original file, never from a copy that was already compressed or sent through a chat app.",
          "Use a plain, evenly lit background for photos. Smooth areas cost almost nothing to store, which leaves more bytes for the face.",
          "Zoom to 100% on the downloaded file and check eyes, text and edges before you submit."
        ],
        "tip": "For scanned documents that need to be tiny, a black-and-white or grayscale version often compresses to a fraction of the colour size with no loss of readability."
      },
      {
        "heading": "Related tasks",
        "paragraphs": [
          "If the size limit comes with exact pixel or centimetre dimensions, use Resize Image, which also has passport presets and an optional KB limit. If you hold a PNG and the form wants a JPG, PNG to JPG converts it first. If your file is a PDF rather than an image, use Compress PDF instead. To check how a lighter modern format compares, try Image to WebP, and keep a JPG copy for portals that do not accept it."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I compress a PNG to 100KB?",
        "a": "Yes, but the output will be JPG or WebP, because PNG is lossless and cannot be squeezed to a target the same way. Choose JPG for the widest compatibility, or WebP if you need to keep transparency."
      },
      {
        "q": "Will compressing to 100KB make my image blurry?",
        "a": "It depends on the image. Most ordinary photos at moderate resolution stay clear at 100 KB. A very large photo may need its dimensions reduced as well, and the tool shows the new pixel size when that happens."
      },
      {
        "q": "How do I compress an image to 20KB or 50KB?",
        "a": "Use the same target-size mode and pick the 20 KB or 50 KB preset, or type the number. Expect lower dimensions for detailed photos. Simple images such as signatures usually reach these sizes easily."
      },
      {
        "q": "What if the tool cannot reach my target size?",
        "a": "It gives you the smallest file it could produce and tells you how large it is. Raise your target slightly, crop out unused areas, or resize the image to smaller dimensions first and try again."
      },
      {
        "q": "Is my image uploaded when I compress it?",
        "a": "No. Target-size compression runs in your browser using the canvas, so the file stays on your device. You only download the result."
      },
      {
        "q": "Is 100KB in the tool the same as 100KB on my computer?",
        "a": "The tool uses 1,000 bytes per KB for the limit, which is slightly stricter than the 1,024-byte figure some systems use. A file that fits under it will fit under either definition."
      },
      {
        "q": "Does it work for several images at once?",
        "a": "The target-size mode handles one image at a time. If you have many files, use the Bulk Image Compressor, which has its own settings."
      },
      {
        "q": "Should I use JPG or WebP for a form upload?",
        "a": "Use JPG unless the form says WebP is allowed. JPG is accepted nearly everywhere, while many older portals reject WebP even though the file would be smaller."
      }
    ]
  },
  {
    "slug": "how-to-create-a-wifi-qr-code",
    "title": "How to Create a Wi-Fi QR Code Guests Can Scan to Connect",
    "metaTitle": "How to Create a Wi-Fi QR Code for Guests (Free Guide)",
    "metaDescription": "Create a Wi-Fi QR code in minutes: enter your network name and password, check it scans, then download and print it for guests.",
    "excerpt": "A Wi-Fi QR code lets guests join your network by pointing their camera at it, with no password to read out. Here is how to make one, print it and fix it when it does not work.",
    "category": "Image Guide",
    "readTime": "8 min read",
    "datePublished": "2026-11-23",
    "dateModified": "2026-11-23",
    "relatedTool": "qr-code-generator",
    "relatedTools": [
      "qr-code-scanner",
      "add-text-to-image",
      "compress-image"
    ],
    "keywords": [
      "how to create a wifi qr code",
      "wifi qr code",
      "make a qr code for wifi password",
      "share wifi with qr code",
      "wifi qr code for guests",
      "print wifi qr code"
    ],
    "sections": [
      {
        "paragraphs": [
          "To create a Wi-Fi QR code, open the QR Code Generator, choose the Wi-Fi type, enter your network name (SSID), pick the security type and type the password, then download the image. Guests scan it with their phone camera and are offered a one-tap join, with no password to spell out.",
          "The code simply stores your network details as text in a standard format that iPhone and Android cameras understand. Nothing is looked up online when someone scans it, so the code keeps working for as long as your network name and password stay the same."
        ]
      },
      {
        "heading": "When and Why You Need a Wi-Fi QR Code",
        "paragraphs": [
          "Reading out a long, random router password is slow and error-prone, especially with characters like 0 and O or l and I. A QR code removes that friction in places where people connect repeatedly."
        ],
        "bullets": [
          "Guests at home: stick a small card on the fridge or in the guest room instead of dictating the password every visit.",
          "Short-term rentals and B&Bs: put the code in the welcome folder so arrivals connect without messaging you.",
          "Cafés, waiting rooms and offices: print a table or reception sign for visitors.",
          "Events and meetings: show the code on a slide so a room of people can join quickly.",
          "Smart devices and tablets: scan once instead of typing a password on a small on-screen keyboard."
        ],
        "tip": "Use a separate guest network if your router offers one. The code then never exposes the password to your main network, and you can change it without disturbing your own devices."
      },
      {
        "heading": "How to Make a Wi-Fi QR Code Step by Step",
        "steps": [
          "Open the QR Code Generator and select the Wi-Fi type under Basics.",
          "Enter the network name exactly as it appears on your devices, including capital letters, spaces and symbols. Choose the security type: WPA / WPA2 / WPA3 for nearly all modern routers, WEP only for very old ones, or None for an open network.",
          "Type the password (it is not needed for an open network). If your network does not broadcast its name, tick Hidden network.",
          "Check the preview. The tool decodes the code again in your browser and shows \"Scans OK\" when it reads back your exact details, or a warning if something risks scanning badly.",
          "Download PNG for screens and documents, SVG for sharp printing at any size, or a PDF at an exact print width. Then test it with a real phone before you print copies."
        ],
        "tip": "The code is generated in your browser, so your password is not uploaded to produce it. The image itself still contains the password in readable form once decoded, so treat it like the password."
      },
      {
        "heading": "Wi-Fi QR Code Settings and Specifics",
        "paragraphs": [
          "These are the options that matter for this code type, based on what the generator offers."
        ],
        "bullets": [
          "Security: WPA covers WPA, WPA2 and WPA3 personal networks. WEP is legacy. None omits the password from the code entirely.",
          "Hidden network: sets a flag so the phone knows to join a network that does not broadcast its name.",
          "Special characters: semicolons, commas, colons, quotation marks and backslashes in the name or password are escaped for you, so you type them normally.",
          "Error correction: Medium (15%) is the default. Choose Quartile or High if the printed code may get scuffed or you add a logo; a logo switches it to High automatically.",
          "Download formats: PNG, JPG, SVG and PDF. PNG and JPG widths go from 128 up to 4,000 px; the PDF is a 300 DPI image sized to the width you choose.",
          "Quiet zone: the blank margin around the code, adjustable from 0 to 8 modules. Leave it at the default of 4 so scanners can find the edges.",
          "Colours: dark code on a light background is safest. The tool warns below a 3:1 contrast ratio and for inverted or transparent-background codes."
        ]
      },
      {
        "heading": "How Guests Scan and Join",
        "paragraphs": [
          "On a recent iPhone, open the Camera app and point it at the code; a banner offers to join the network. On most Android phones the camera app, Google Lens or the Wi-Fi settings screen has a scan option, and the exact wording varies by manufacturer and version.",
          "Older devices may need a separate scanner app. If a guest has trouble, you can verify the code yourself with the QR Code Scanner, which decodes an image and shows the network name, security type and password it contains."
        ]
      },
      {
        "heading": "Common Mistakes and Troubleshooting",
        "paragraphs": [
          "Most failed Wi-Fi codes come down to a typo or a print problem rather than the code format. Work through these in order."
        ],
        "bullets": [
          "The phone says it cannot join: the network name or password differs from the router. Names are case-sensitive, so \"Home-WiFi\" and \"home-wifi\" are different networks. Copy them from the router settings and regenerate.",
          "Wrong security type: choosing WPA for an open network, or None for a protected one, makes joining fail. Check the router page and match it.",
          "Hidden network will not connect: tick Hidden network and regenerate. Without the flag some phones will not look for a name that is not being broadcast.",
          "The code will not scan at all: it is probably too small, low in contrast or blurry. Print it at least 2.5 cm (about 1 inch) wide, use dark on light, and avoid glossy lamination that reflects light.",
          "It worked, then stopped: you changed the router password or name. Static codes cannot be edited, so create and reprint a new one.",
          "The code looks cut off: a tight crop removed the quiet zone. Keep a white margin around it when you place it in a document.",
          "The generator shows a warning: a gradient, a large logo or low contrast can lower reliability. Remove the styling or raise contrast, then confirm \"Scans OK\" again."
        ],
        "tip": "Always test the final printed copy with two different phones, ideally one iPhone and one Android, before you laminate or hand out a batch."
      },
      {
        "heading": "Tips for Best Results",
        "bullets": [
          "Keep the design plain. A black code on white is the most reliable choice, and styling only helps if the preview still says it scans.",
          "Add a human fallback. Print the network name under the code, and the password too if the sign stays private, so someone with an old phone can type it.",
          "Use the Scan me frame or a short label such as \"Guest Wi-Fi\" so people know what the code does. A frame is included in the downloaded image.",
          "Choose SVG or a large PNG for posters and table signs. A small image enlarged in a document goes soft and scans poorly.",
          "Store the file somewhere you can find it. When you change your password, you will need to generate and reprint the code with the new details.",
          "Think about where it hangs. A code in a public space gives anyone who sees it access, so use a guest network and change the password if the sign goes missing."
        ]
      },
      {
        "heading": "Related Tasks",
        "paragraphs": [
          "Once the code is made, a few other tools help finish the job. Use the QR Code Scanner to read back any existing code, including one from a router label, and confirm what it contains. To turn the code into a printable sign with a title like \"Guest Wi-Fi\" and some instructions, Add Text to Image lets you place text on the downloaded PNG. If you are dropping the image into an email or a web page and it is heavier than you want, Compress Image reduces its file size, though SVG is already tiny and needs no compression."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is a Wi-Fi QR code safe to share?",
        "a": "It is as safe as sharing the password itself, because anyone who scans it can read the network name and password. Share it only where you would be happy to give out the password, and use a guest network for visitors."
      },
      {
        "q": "Does a Wi-Fi QR code work on both iPhone and Android?",
        "a": "Yes. The WIFI text format is understood by the built-in camera or scanner on current iPhones and most Android phones. The exact join prompt differs, and very old devices may need a scanner app."
      },
      {
        "q": "What happens if I change my Wi-Fi password?",
        "a": "The old code stops working for new connections, because the password is stored inside the image. Make a new code with the updated password and replace the printed copies."
      },
      {
        "q": "Do I need to choose WPA, WPA2 or WPA3?",
        "a": "No. The WPA / WPA2 / WPA3 option covers all of them, so pick it for any modern password-protected network. Only choose WEP for a very old router, or None for an open network."
      },
      {
        "q": "Is my Wi-Fi password uploaded when I make the code?",
        "a": "No. The QR Code Generator creates the code in your browser, so the details you type are not sent to a server to produce the image. The finished image still contains the password, so keep it private."
      },
      {
        "q": "Will the QR code expire?",
        "a": "No. It is a static code with the details encoded in the image itself, with no redirect or subscription behind it. It works until your network name or password changes."
      },
      {
        "q": "How big should I print a Wi-Fi QR code?",
        "a": "About 2.5 cm (1 inch) wide is a practical minimum for scanning from close range, and larger is better for a wall sign. Keep the white margin, use dark on light, and scan a test print before making copies."
      },
      {
        "q": "Can I make a QR code for a hidden network?",
        "a": "Yes. Tick Hidden network in the Wi-Fi form so the code flags it as non-broadcasting. Enter the exact network name and password, since the phone cannot find it by browsing."
      }
    ]
  },
  {
    "slug": "how-to-extract-text-from-an-image",
    "title": "How to Extract Text From an Image or Screenshot",
    "metaTitle": "How to Extract Text From an Image (Free, In Browser)",
    "metaDescription": "Extract text from a photo or screenshot with OCR in your browser. Paste, pick a language, copy or save as .txt, and fix common errors.",
    "excerpt": "Paste a screenshot or upload a JPG, PNG or WebP, choose the language, and copy the recognised text. Here is how to get clean results and fix the usual OCR mistakes.",
    "category": "Image Guide",
    "readTime": "7 min read",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "relatedTool": "image-to-text",
    "relatedTools": [
      "ocr-pdf",
      "pdf-to-text",
      "crop-image"
    ],
    "keywords": [
      "how to extract text from an image",
      "extract text from screenshot",
      "copy text from image",
      "image to text ocr",
      "get text from photo"
    ],
    "sections": [
      {
        "paragraphs": [
          "To extract text from an image, run it through OCR (optical character recognition): open the Image to Text tool, add a JPG, PNG or WebP file or paste a screenshot with Ctrl+V, pick the language, and click Extract Text. The recognised text appears in an editable box where you can copy it or download it as a .txt file.",
          "The recognition runs in your browser using the Tesseract engine, so the image is not uploaded for English text. This guide covers when OCR is the right tool, the exact steps, what limits accuracy, and how to fix the errors you are most likely to see."
        ]
      },
      {
        "heading": "When do you need to extract text from an image?",
        "paragraphs": [
          "An image of text is just pixels. You cannot select a word, search for it, or paste it into a document. OCR turns those pixels back into characters you can edit. The situations where this saves real time are fairly specific:",
          "Most people reach for it when retyping would be slow or error-prone. A tracking number, a long URL or a licence key in a screenshot is easy to mistype by hand, and a recognised copy lets you paste it directly. The same goes for a paragraph from a slide, a photographed page of a book, or a table of figures someone sent as a picture."
        ],
        "bullets": [
          "Quoting text from a screenshot of a chat, an app, a video frame or a slide that has no copy option.",
          "Pulling a reference number, address or code from a photo of a letter, receipt or label.",
          "Digitising a photographed page of a printed document or book for notes.",
          "Getting text out of a scanned form that was saved as JPG or PNG instead of PDF.",
          "Making screenshot content searchable by saving it as a plain text file alongside the image."
        ]
      },
      {
        "heading": "How to extract text from an image, step by step",
        "steps": [
          "Open the Image to Text tool on pdfandimage.com.",
          "Add the image: drag a JPG, PNG or WebP file onto the drop area, or copy a screenshot and press Ctrl+V (Cmd+V on Mac) anywhere on the page.",
          "Choose the Language of the text from the dropdown. Options are English, Spanish, French, German and Chinese (Simplified).",
          "Click Extract Text and wait while the progress bar shows the OCR engine loading and then reading the text.",
          "Read the result in the text box and correct any mistakes directly there, since the box is editable.",
          "Click Copy Text to paste it elsewhere, or Download .txt to save it. The file is named after your image."
        ],
        "tip": "The paste shortcut is the fastest route for screenshots. Take the screenshot to your clipboard, switch to the tool and press Ctrl+V. You skip saving a file entirely."
      },
      {
        "heading": "Image to text or PDF to text: which one do you need?",
        "paragraphs": [
          "Check what you actually have before you start. A screenshot, a phone photo or a saved JPG, PNG or WebP is an image, and Image to Text is the right tool. A PDF is different: if you can already click and highlight words in it, the text exists and PDF to Text extracts it exactly, with no recognition errors at all. If the PDF is a scan and you cannot select anything, it holds page images, and OCR PDF runs recognition on every page.",
          "A quick test is to open the file and try to drag-select a word. Selection works means no OCR is needed. Selection fails means OCR is the only way to get the characters out, and then image quality decides everything."
        ]
      },
      {
        "heading": "What the tool supports and its limits",
        "paragraphs": [
          "These details come from how the tool is built, so you know what to expect before you start:"
        ],
        "bullets": [
          "Input formats: JPG, PNG and WebP. For HEIC, AVIF or BMP photos, convert them to JPG first.",
          "One image per run. For a multi-page scanned document, use OCR PDF instead.",
          "Languages: English, Spanish, French, German and Chinese (Simplified). Pick one language per run.",
          "Privacy: the image is decoded and recognised in your browser. English recognition data is served from this site. Other languages download their data file once from a public CDN the first time you use them, and the image itself is not uploaded.",
          "Transparent PNGs are placed on a white background before recognition, so dark text on a transparent layer is still read.",
          "Output: plain text only. Fonts, colours, columns and layout are not preserved.",
          "Handwriting is not reliably recognised. The tool is built for printed text."
        ]
      },
      {
        "heading": "What affects how accurate the text is",
        "paragraphs": [
          "OCR compares shapes in the image with known letter forms, so anything that blurs or distorts those shapes costs accuracy. A clean screenshot of system text usually comes out almost perfectly, because the letters are crisp and evenly spaced. A phone photo of a curved book page can contain many errors.",
          "Resolution matters most. As a rough guide, letters should be at least about 20 to 30 pixels tall in the image. A screenshot taken on a small phone screen and then shrunk by a messaging app is often below that, and recognition suffers. If you have the original, use it instead of a forwarded copy.",
          "Contrast and background come next. Dark text on a plain light background is ideal. Text over a photo, a gradient or a patterned background gives the engine a hard time, because it cannot separate the letters from the texture behind them. Skew also hurts: a photo taken at an angle makes lines slope, so photograph documents from directly above."
        ],
        "tip": "Crop the image to just the block of text you need before running OCR. Removing icons, borders and unrelated content reduces garbage characters. The Crop Image tool does this in a few clicks."
      },
      {
        "heading": "Common mistakes and how to fix them",
        "paragraphs": [
          "Most bad results trace back to a handful of causes. Work through them in this order:"
        ],
        "bullets": [
          "Output is gibberish or empty: check the language setting first. Reading French text with English selected, or the reverse, damages accents and word shapes. If the box says no text was found, try a sharper, higher-contrast image.",
          "Letters swapped, such as 0 and O, 1 and l, rn and m: these are classic OCR confusions. Proofread numbers, codes and names against the original, and fix them in the editable box.",
          "Lines merged or out of order: multi-column layouts, tables and sidebars are read as one stream. Crop each column separately and run them one at a time.",
          "Image is blurry or tiny: re-take or re-export the screenshot at full size. Enlarging a low-resolution image adds pixels but not real detail, so it rarely rescues unreadable text.",
          "Faded or low-contrast text: raise contrast or convert to grayscale before extracting, so the letters stand out from the background.",
          "Extraction fails with an error: for non-English languages the data file needs a connection the first time. Check your connection and try again.",
          "Handwriting comes out wrong: expected. Type those parts manually."
        ]
      },
      {
        "heading": "Tips for the best results",
        "bullets": [
          "Screenshot at 100 percent zoom rather than zoomed out. Larger on-screen text gives cleaner recognition.",
          "Use dark text on a light background. If your app uses dark mode, switch to light mode for the screenshot if you can.",
          "Hold the camera parallel to the page and use even light, with no shadow across the text.",
          "Select the correct language every time, even if you extract text often.",
          "Proofread anything that matters, such as amounts, dates, IDs and email addresses, against the original image.",
          "Never rely on OCR alone for legal or financial documents. Treat the output as a draft."
        ],
        "tip": "For a long block of text, paste it into a document and use find and replace to check for repeating errors, such as a number that keeps appearing as a letter."
      },
      {
        "heading": "Related tasks: PDFs, cropping and plain text",
        "paragraphs": [
          "If the text lives in a scanned PDF rather than a single image, use OCR PDF. It renders each page and recognises it in turn, which is quicker than saving every page as an image yourself. If your PDF already has selectable text, PDF to Text pulls it out directly without OCR, which is both faster and exact.",
          "Crop Image is useful before extraction, to isolate one block of text and drop the clutter around it. For a full walkthrough of scanned documents, see the guide on extracting text from scanned PDFs using OCR."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I copy text from an image on my computer?",
        "a": "Open the Image to Text tool, add the image or paste a screenshot with Ctrl+V, choose the language and click Extract Text. When recognition finishes, click Copy Text and paste it wherever you need it."
      },
      {
        "q": "Is it safe to extract text from a private screenshot?",
        "a": "For English text, the image is recognised in your browser and is not uploaded. For other languages, only the language data file is downloaded from a public CDN, and your image still stays on your device. You can check the page for the processing notes."
      },
      {
        "q": "What image formats can I use?",
        "a": "JPG, PNG and WebP. If your photo is HEIC from an iPhone, convert it to JPG first, then extract the text from the converted file."
      },
      {
        "q": "Why is the extracted text full of mistakes?",
        "a": "The usual causes are a low-resolution image, a wrong language selection, a busy background or a tilted photo. Fix those first, then proofread the output, since characters like 0 and O or 1 and l are easy to confuse."
      },
      {
        "q": "Can it read handwriting?",
        "a": "Not reliably. The tool is designed for printed text such as screenshots, documents and labels. Handwritten notes will produce errors or no result, so plan to type them manually."
      },
      {
        "q": "Does it keep the original layout, tables or fonts?",
        "a": "No. The result is plain text in reading order. Columns and tables can end up merged, so crop sections separately if the order matters."
      },
      {
        "q": "Can I extract text from several images at once?",
        "a": "The tool processes one image per run. For several pages, run them one after another, or put them in a PDF and use OCR PDF."
      },
      {
        "q": "Which languages are supported?",
        "a": "English, Spanish, French, German and Simplified Chinese. Choose one language per run, since mixing languages in the same image lowers accuracy."
      }
    ]
  },
  {
    "slug": "how-to-blur-the-background-of-a-photo",
    "title": "How to Blur the Background of a Photo (Portrait Effect Without a Fancy Camera)",
    "metaTitle": "How to Blur the Background of a Photo (Free, No Upload)",
    "metaDescription": "Blur the background of a photo while keeping the subject sharp. Pick the subject, set the strength and download the result, all in your browser.",
    "excerpt": "You do not need a wide-aperture lens to get a portrait look. Here is how to blur a photo background, keep the subject sharp, choose the right strength and fix the usual problems.",
    "category": "Image Guide",
    "readTime": "9 min read",
    "datePublished": "2026-12-07",
    "dateModified": "2026-12-07",
    "relatedTool": "blur-image",
    "relatedTools": [
      "remove-background",
      "image-brightness",
      "compress-image"
    ],
    "keywords": [
      "how to blur the background of a photo",
      "blur background of a picture",
      "portrait mode effect on any photo",
      "blur background keep subject sharp",
      "blur background product photo"
    ],
    "sections": [
      {
        "paragraphs": [
          "To blur the background of a photo, open Blur Image, choose \"Background only\", upload your picture and click Blur Background. The tool finds the subject, keeps it sharp and blurs everything behind it, and you download the result as a new file.",
          "This works on pictures that were never taken in portrait mode: a phone snapshot, a product shot on a cluttered desk or a pet photographed in a messy room. The blur is applied after the fact, so the quality of the result depends on how clearly the subject stands apart from what is behind it."
        ]
      },
      {
        "heading": "When do you need to blur a photo background?",
        "paragraphs": [
          "A blurred background removes the things a viewer should not be looking at. The usual situations are practical rather than artistic:"
        ],
        "bullets": [
          "Profile and ID-style pictures: a tidy-looking backdrop for a LinkedIn, team page or marketplace profile when the real room behind you is messy.",
          "Product listings: a bottle, mug or pair of shoes shot at home, with the clutter behind it softened so the item reads clearly.",
          "Privacy: a street number, a document on a table or a child's school uniform visible behind the person you meant to photograph.",
          "Pets and kids: photos where the subject is great but the room is not.",
          "Thumbnails and social posts: separating the subject from a busy scene so it stays readable at small sizes."
        ],
        "tip": "If the real goal is to hide something specific, such as a face or a licence plate, use the \"Selected areas\" mode instead. A blurred background still shows the subject in full, so it does not anonymise anyone."
      },
      {
        "heading": "How do you blur the background step by step?",
        "paragraphs": [
          "The whole process runs in your browser tab. The first time you use background blur, the page downloads a small AI model from pdfandimage.com itself, then reuses it."
        ],
        "steps": [
          "Open Blur Image and drop in a JPG, PNG or WebP file (up to 50 MB). The tool takes one image at a time.",
          "Under \"What to blur\", choose \"Background only\". Leave \"Subject to keep sharp\" on Auto, or pick Person or \"Any subject (pets, products)\" if Auto picks the wrong thing.",
          "Set the blur strength with the slider. It runs from 1 to 50 and starts at 10, which is a clear but moderate softening. Raise it for a stronger separation.",
          "Optional: tick \"Depth-graded blur (portrait mode)\" so the blur increases with distance from the subject instead of being uniform. This downloads an extra model of about 27 MB once.",
          "Click Blur Background and wait for the progress label to finish. The first run is the slowest because of the model download.",
          "Compare the Before and After previews, then download the file. If the edge or strength is off, change the slider or subject setting and run it again."
        ]
      },
      {
        "heading": "What settings and limits does the tool have?",
        "paragraphs": [
          "These are the specifics that decide how the result looks and how long it takes."
        ],
        "bullets": [
          "Input formats: JPG, PNG and WebP, up to 50 MB per file. HEIC from an iPhone is not accepted directly, so convert it to JPG first.",
          "Output format: a PNG stays PNG and a WebP stays WebP. Everything else, including JPG, is saved as JPG at quality 0.92. The file is named blurred with the matching extension.",
          "Subject modes: Auto, Person and \"Any subject\". Person uses a model of roughly 26 MB that is tuned to people. Any subject uses a model of about 5 MB that can also pick out pets and products.",
          "Blur strength: 1 to 50. The effect is a lens-style blur rather than a flat smear, and bright highlights in the background can turn into soft round bokeh spots.",
          "Depth-graded blur: optional, about 27 MB extra on first use, and it can add around 10 seconds on a slower device. If the depth model cannot load, the tool tells you and falls back to a uniform blur.",
          "Sharpness: the subject is composited back at the original resolution. The blurred layer is computed at a reduced size and scaled up, which is not noticeable because a blur has no fine detail to lose.",
          "Privacy: processing happens on your device and the models are served from this site, so the photo is not uploaded for the blur.",
          "Fallback: if the advanced model cannot run in your browser, the tool switches to a basic people-only detector and shows a notice saying so."
        ]
      },
      {
        "heading": "Why does the blur look wrong, and how do you fix it?",
        "paragraphs": [
          "Most bad results come from the subject being hard to separate, not from the slider. Match the symptom to the fix:"
        ],
        "bullets": [
          "\"No clear subject found\": the photo has nothing that stands out. Switch the subject to \"Any subject\", pick a picture where the subject contrasts with its surroundings, or use \"Whole image\" if you simply want it softened.",
          "A pet or product gets blurred along with the background: Person mode only knows people. Choose \"Any subject (pets, products)\" and run it again.",
          "A rough or cut-off edge around hair, fur or glass: thin and see-through edges are the hardest for any automatic cutout. Lower the strength a little so the transition is less obvious, and avoid shots where hair crosses a bright background.",
          "Part of the background stays sharp: items touching the subject, such as a chair or hand-held object, may be treated as part of it. Reframe or crop before blurring.",
          "It looks fake or \"pasted on\": a uniform blur behind a subject that stands in a deep scene looks flat. Turn on depth-graded blur so the near ground softens less than the far wall.",
          "Several people, only one is sharp: the matte follows what it detects as the main subject. Try Person mode, or take the photo with the group at a similar distance.",
          "Slow or stuck on first run: it is downloading the model. Wait for it once, then later runs are faster in the same tab session."
        ]
      },
      {
        "heading": "Tips for a natural-looking result",
        "paragraphs": [
          "The best fix starts with the photo you take. A subject standing a few metres in front of the background separates far better than one leaning against a wall, and any gap gives the depth-graded option something to work with."
        ],
        "bullets": [
          "Choose moderate strength first. Values around 8 to 15 look like a normal portrait lens, while 35 to 50 starts to look like a studio cut-out.",
          "Use a subject that contrasts in colour or brightness with what is behind it. A dark sweater on a dark door is the hard case.",
          "Keep the subject fully in frame and unobstructed. Cropped hands and objects partly hidden behind the subject confuse the edge.",
          "Fix exposure after blurring, not before. If the photo is dull, adjust it afterwards with Adjust Brightness & Contrast.",
          "For listings and web pages, finish with compression so the file stays light. Blurred areas compress very well because they contain little detail."
        ],
        "tip": "Run it twice on purpose: once with a mild setting and once with a stronger one, and keep both downloads. Comparing them side by side on a phone screen is the quickest way to find the level that looks natural."
      },
      {
        "heading": "What is the difference between blurring the whole photo and the background only?",
        "paragraphs": [
          "Blur Image has three modes, and picking the right one avoids redoing the job. \"Whole image\" applies one blur to every pixel, which suits a soft-focus look or a photo you want to use as a text backdrop. \"Background only\" protects the subject and is the one for portraits and products. \"Selected areas\" blurs or pixelates only the boxes you draw, and its Detect faces button boxes faces for you so you can check and adjust them before applying.",
          "Whole-image mode uses the browser's own blur filter, so the strength is measured in pixels of radius. Background mode uses the subject detection described above, which is why it needs the model download and takes longer."
        ]
      },
      {
        "heading": "What other tasks go with blurring a background?",
        "paragraphs": [
          "Blurring is often one step in a small editing chain. These are the nearby tools and what each one solves:"
        ],
        "bullets": [
          "Remove Background: when you want the background gone or replaced with a plain colour rather than softened, for example a white product backdrop.",
          "Adjust Brightness & Contrast: to lift a dull or dark photo after the blur, or to make the subject stand out further.",
          "Compress Image: to shrink the finished photo for email, a website or an upload form."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I blur the background of a photo that was not taken in portrait mode?",
        "a": "Yes. The tool works on any ordinary JPG, PNG or WebP by detecting the subject after the fact. Results are best when the subject clearly stands out from what is behind it."
      },
      {
        "q": "Is my photo uploaded when I blur the background?",
        "a": "No. Detection and blurring run in your browser, and the AI models are served from this site, so the photo stays on your device. The only thing downloaded is the model, once, the first time you use the feature."
      },
      {
        "q": "Can it blur the background behind a pet or a product?",
        "a": "Yes. Set \"Subject to keep sharp\" to \"Any subject (pets, products)\". Auto will often work too, but picking it yourself avoids a case where a people-only detector ignores the object."
      },
      {
        "q": "What blur strength should I use?",
        "a": "Start at the default of 10 and move up in small steps. Around 8 to 15 looks like a natural portrait, and higher values look more dramatic and make edge flaws easier to see."
      },
      {
        "q": "What does depth-graded blur do?",
        "a": "It makes the blur grow with distance from the subject instead of applying one amount everywhere, which is closer to how a real lens behaves. It needs an extra download of about 27 MB the first time and can add roughly 10 seconds on slower devices."
      },
      {
        "q": "Why do I get a \"No clear subject found\" message?",
        "a": "The model could not find a subject that stands out from the background. Try \"Any subject\", use a photo with more contrast between the subject and the scene, or choose \"Whole image\" if you only want an overall softening."
      },
      {
        "q": "Can I blur several photos at once?",
        "a": "No. Blur Image handles one image per run, so repeat the steps for each photo. Use the same strength and subject setting each time so a set of pictures looks consistent."
      },
      {
        "q": "Will blurring the background hide a person's identity?",
        "a": "No, the subject stays sharp by design. To hide faces, plates or text, use the \"Selected areas\" mode, which blurs or pixelates only the regions you choose, and check every box before downloading."
      }
    ]
  }
,

  // ── 2026-12-09: how-to-convert-jpg-to-pdf-under-200kb ──
  {
    "slug": "how-to-convert-jpg-to-pdf-under-200kb",
    "title": "How to Convert JPG to PDF Under 200KB (or 100KB) for Online Forms",
    "metaTitle": "Convert JPG to PDF Under 200KB or 100KB (Free Guide)",
    "metaDescription": "Get a JPG-to-PDF file under 200 KB or 100 KB for a form upload. Shrink the photo first, convert it, then check the size. Runs in your browser.",
    "excerpt": "Application portals often cap uploads at 200 KB or 100 KB. Here is how to turn a JPG into a PDF that fits, why the order of the steps matters, and what to do when it will not shrink enough.",
    "category": "PDF Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "jpg-to-pdf",
    "relatedTools": [
      "compress-pdf",
      "compress-image",
      "merge-pdf"
    ],
    "keywords": [
      "jpg to pdf under 200kb",
      "convert jpg to pdf under 200kb",
      "jpg to pdf under 100kb",
      "jpg to pdf 200kb",
      "reduce jpg to pdf size for upload",
      "photo to pdf for online form"
    ],
    "sections": [
      {
        "paragraphs": [
          "To get a JPG into a PDF under 200 KB, shrink the photo first and convert it second. The JPG to PDF tool embeds a JPEG into the PDF as it is, so the PDF ends up about as large as the photo you put in. If the photo is 3 MB, the PDF will be around 3 MB, and a PDF built from a 150 KB photo will fit a 200 KB limit.",
          "This guide covers two routes that both work on pdfandimage.com, how to split a size budget across several pages, how to check the final size before you upload, and what to do when the file will not get small enough. The same method works for a 100 KB limit, only with a smaller budget."
        ]
      },
      {
        "heading": "Why Forms Ask for a PDF Under 200 KB or 100 KB",
        "paragraphs": [
          "Many government, exam, scholarship, job and university portals cap uploads at a few hundred kilobytes, and the cap is usually written as \"PDF, maximum 200 KB\" or \"between 20 KB and 100 KB\". Portals store millions of files, so a straight-from-camera photo is rejected outright.",
          "The usual trigger is a document that only exists on paper: an ID card, a marksheet, a signed declaration, a certificate or a utility bill. You photograph it, and the portal wants a PDF. The photo is typically 2 to 8 MB, which is 10 to 40 times over the limit, so the conversion alone does not solve the problem."
        ]
      },
      {
        "heading": "How to Convert JPG to PDF Under 200 KB (Step by Step)",
        "paragraphs": [
          "This is the most predictable route because you control the size of the image before it goes into the PDF."
        ],
        "steps": [
          "Open the Compress Image tool, select your JPG, choose the target size mode and enter the budget in KB. For a one-page PDF with a 200 KB limit, 150 KB is a safe target because the PDF adds a little structure of its own. If the photo is already smaller than the target, the tool leaves it unchanged and tells you.",
          "Click compress, then check the reported size and the dimensions line. If the tool had to reduce the pixel dimensions, it shows the new width and height. Download the compressed JPG.",
          "Open the JPG to PDF tool and add the compressed JPG. If you have several pages, add them all (up to 20 images) and drag them into the order the form expects.",
          "Click \"Convert to PDF\" and download the file. It is named images.pdf, so rename it to something the portal will accept, such as your name and the document type.",
          "Check the file size in your file manager before uploading. Use decimal units if you can: 200 KB is 200,000 bytes, and a file of 195 KB on your phone may be shown as slightly different on another system. Aim at least 10 percent under the limit.",
          "Open the PDF and zoom in on the smallest text, the signature and any stamps to confirm they are still readable. Upload only after this check."
        ],
        "tip": "Keep your original photos. If the portal rejects the PDF, you can always redo the work from the full-quality image, while a heavily compressed copy cannot be restored."
      },
      {
        "heading": "The Other Route: Convert First, Then Compress the PDF",
        "paragraphs": [
          "If you already have a PDF made from JPGs, or you would rather not touch each photo, convert first and then run the PDF through Compress PDF with a target size of 200 KB or 100 KB. The tool tries a lossless pass first, which keeps the PDF structure and does not change the images. For a PDF made of photos, that rarely gets under 200 KB on its own.",
          "When the lossless pass is not enough, the tool re-renders each page as a JPEG image and rebuilds the PDF, adjusting resolution and quality over up to six passes until it fits or runs out of room. It reports whether it reached your target and shows the exact size. Because your PDF is already made of pictures, nothing visible is lost that was not already an image. The cost is that fine print can soften more than if you had compressed the original photo directly.",
          "Use this route when you need a quick answer for a single page. Use the first route when you have several pages, when each page has a different importance, or when the result must stay legible."
        ]
      },
      {
        "heading": "How to Split a 200 KB Budget Across Several Pages",
        "paragraphs": [
          "A PDF built from several JPGs is roughly the sum of those JPGs plus a small amount of PDF overhead. That means the limit applies to the total, and every page takes a share of it.",
          "Divide the limit by the number of pages and leave headroom. For a 200 KB limit and a two-page document, a target of about 90 KB per image gives roughly 180 KB in total. For a 100 KB limit and the same two pages, about 45 KB each is a sensible starting point. Compress each page to its own target, then convert them together.",
          "If one page is mostly white paper and another is a dense photo ID, they do not need equal shares. Give the denser page more of the budget, check the result, and rebalance if the total is over. Compress Image reports the size it reached, so you can add the numbers before you convert."
        ],
        "bullets": [
          "1 page at 200 KB: aim for an image of about 150 to 180 KB.",
          "2 pages at 200 KB: aim for about 80 to 90 KB per image.",
          "3 pages at 200 KB: aim for about 55 to 60 KB per image, and consider whether all three pages are needed.",
          "1 page at 100 KB: aim for about 70 to 90 KB.",
          "2 pages at 100 KB: aim for about 40 to 45 KB per image."
        ]
      },
      {
        "heading": "What the Tools Do: Formats, Limits and Sizes",
        "paragraphs": [
          "These details come from how the tools on this site actually behave, so you can plan around them."
        ],
        "bullets": [
          "JPG to PDF accepts JPG and PNG files, up to 20 images per run and up to 50 MB per file. Each image becomes one page, in the order shown in the list.",
          "A JPG is placed into the PDF without being recompressed, so converting does not make it smaller. A PNG is embedded in a different way and a PNG photograph is usually much larger than the same photo as a JPG, so convert photos to JPG first if size matters.",
          "The PDF page takes the pixel dimensions of the image. A 4000 by 3000 pixel photo becomes a very large page that your viewer scales down, so reducing the pixel dimensions also reduces the file size.",
          "Compress Image offers target sizes such as 20, 50, 100 and 200 KB and a custom value of at least 1 KB. If it cannot reach the target, it tells you the smallest size it managed.",
          "Compress PDF accepts one PDF up to 50 MB and a custom target of at least 20 KB. Presets include 100 KB, 200 KB, 500 KB, 1 MB and 2 MB.",
          "If Compress PDF has to turn pages into images, text in the output is no longer selectable and links and form fields are removed. For a PDF that came from photos, this changes nothing you could use."
        ]
      },
      {
        "heading": "Common Problems and How to Fix Them",
        "bullets": [
          "The PDF is still over the limit: the budget was too generous. Recompress the JPG to a lower target, or run the PDF through Compress PDF with the same limit. Check the size again before uploading.",
          "The text is blurry after compression: the target is too aggressive for a photographed page. Raise the limit slightly if the form allows, or re-photograph the page closer, in even light, so the text fills more of the frame and survives compression.",
          "The tool says it could not reach the target: the document has too much detail for that size. Remove pages the form does not need, crop away empty margins before compressing, or use a larger target if there is any flexibility.",
          "The PDF is smaller than the portal minimum: some forms require 20 KB or more. Compress to a higher target, such as 40 KB, and convert again.",
          "A page is sideways or upside down: rotate the photo with the Rotate Image tool before converting, or fix the PDF afterwards with Rotate PDF.",
          "A PNG screenshot makes the PDF huge: convert it to JPG first with PNG to JPG, then compress it."
        ]
      },
      {
        "heading": "Tips for the Smallest Readable PDF",
        "bullets": [
          "Start with a good photo. A sharp, evenly lit, straight-on shot compresses far better than a dark, tilted one, because noise and shadow use up bytes without adding information.",
          "Crop out the table, fingers and background before compressing. Every pixel of desk you remove is a pixel that does not take part of the budget.",
          "Use grayscale for black-and-white documents if the form allows it. The Grayscale Image tool removes colour before you compress, and a document with no colour usually needs fewer bytes to look clean."
        ],
        "tip": "If a form asks for 100 KB and your document is three dense pages, check whether it accepts a single combined page or separate uploads per document. Splitting the upload is often easier than squeezing everything under one tiny limit."
      },
      {
        "heading": "Related Tasks and Tools",
        "paragraphs": [
          "If you already have a PDF and only need it smaller, go straight to Compress PDF and pick 100 KB or 200 KB as the target. If you need to shrink a photo for an upload that wants an image rather than a PDF, Compress Image covers 20, 50, 100 and 200 KB targets.",
          "If you have several PDFs that must go in as one file, join them with Merge PDF first, then compress the merged file once so the budget applies to the final document. And if a portal wants an image and you have a PDF, the reverse is PDF to JPG, which extracts each page as its own picture."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I convert a JPG to a PDF under 200 KB?",
        "a": "Compress the JPG to roughly 150 KB with Compress Image, then convert it with JPG to PDF and check the size of the result. The converter does not recompress the JPG, so the PDF will be close to the size of the image you put in. If it is still over, run the PDF through Compress PDF with a 200 KB target."
      },
      {
        "q": "Does converting JPG to PDF make the file smaller?",
        "a": "No. The JPG is embedded as it is, so the PDF is about the same size as the image, plus a little overhead. Any size reduction has to come from compressing the image before converting or compressing the PDF afterwards."
      },
      {
        "q": "Can I get a multi-page PDF under 100 KB?",
        "a": "Sometimes. The pages share the budget, so two pages leave about 45 KB each, which works for a clean black-and-white scan but not for a dense colour photo. Crop, convert to grayscale and compress each page, and test the readability of the smallest text."
      },
      {
        "q": "Will my text still be readable at 100 KB?",
        "a": "For a single well-lit page, usually yes, but there is no guarantee. Open the final PDF, zoom in on the smallest print and the signature, and compare it with the original. If it is not readable, increase the limit or retake the photo closer to the page."
      },
      {
        "q": "Is my document uploaded when I convert or compress it here?",
        "a": "No. The JPG to PDF, Compress Image and Compress PDF tools run in your browser, so the file is processed on your own device. That is useful when the document is an ID card or a certificate."
      },
      {
        "q": "Why does the form say my PDF is too large when my computer shows less than 200 KB?",
        "a": "Different systems count a kilobyte as 1,000 or 1,024 bytes, so the displayed size can vary slightly. Aim at least 10 percent under the limit, and for the tools on this site the target is treated as 1,000 bytes per KB, which is the stricter reading."
      },
      {
        "q": "Should I use JPG or PNG as the source image?",
        "a": "Use JPG for photographs and scans. A PNG of a photo is usually several times larger, which uses up the budget quickly. If you only have a PNG, convert it to JPG first."
      },
      {
        "q": "What if the tool cannot reach 100 KB or 200 KB?",
        "a": "It reports the smallest size it could produce. Remove pages you do not need, crop empty margins, convert to grayscale, or ask whether the portal accepts a slightly larger file. Retaking the photo in better light also helps more than extra compression does."
      }
    ]
  },
  {
    "slug": "how-to-scan-a-qr-code-on-your-phone",
    "title": "How to Scan a QR Code on Your Phone (iPhone and Android)",
    "metaTitle": "How to Scan a QR Code on Your Phone: iPhone & Android",
    "metaDescription": "Scan a QR code on iPhone or Android with the built-in camera, or read one from a screenshot or saved image. Steps and fixes included.",
    "excerpt": "Most phones scan QR codes with the normal camera app, no extra app needed. Here is how on iPhone and Android, what to do when the code is a screenshot, and how to avoid dodgy links.",
    "category": "Image Guide",
    "readTime": "9 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "qr-code-scanner",
    "relatedTools": [
      "qr-code-generator",
      "image-to-text",
      "crop-image"
    ],
    "keywords": [
      "how to scan a qr code on your phone",
      "how to scan a qr code on iphone",
      "how to scan a qr code on android",
      "scan qr code from screenshot",
      "qr code not scanning",
      "scan qr code from image"
    ],
    "sections": [
      {
        "paragraphs": [
          "To scan a QR code on your phone, open the normal Camera app, point it at the code so the whole square is in view, and tap the banner or link that appears. Current iPhones and most Android phones do this without any extra app.",
          "The case that trips people up is when the code is not in front of you: it is in a screenshot, a photo, a PDF or on your laptop screen. A phone cannot point its camera at itself, so you need a way to read the code from an image. This guide covers both situations, plus the fixes for codes that refuse to scan and a few checks worth doing before you open any link."
        ]
      },
      {
        "heading": "When and Why You Need to Scan a QR Code",
        "paragraphs": [
          "QR codes now sit on restaurant tables, parcels, posters, tickets and bills, and the quickest route is nearly always the phone camera. A second group of situations needs a different approach, because the code is stored as an image rather than printed somewhere you can aim at."
        ],
        "bullets": [
          "Menus, parking meters and posters: point the camera at the printed code. This is the standard case.",
          "Wi-Fi codes: scanning offers a one-tap join, so you skip typing a long password.",
          "Event tickets and boarding passes sent by email: the code is on your screen, often on the same phone, so you read it from a screenshot or saved image instead.",
          "Codes in a PDF or on a laptop: you can scan the laptop screen with your phone, or load a screenshot of it into a scanner on the computer itself.",
          "Codes you want to check first: reading the code as text lets you see the full address before anything opens."
        ],
        "tip": "If the code is on the same phone you are holding, do not try to photograph the screen. Take a screenshot and read the code from that image instead; it is faster and sharper."
      },
      {
        "heading": "How to Scan a QR Code with the Camera App",
        "paragraphs": [
          "The built-in method is the same idea on both systems, with small differences in where the result appears."
        ],
        "bullets": [
          "iPhone: open the Camera app, hold the phone about 15 to 30 cm from the code, and keep the whole code in the frame. A yellow link or banner appears at the top of the screen; tap it to open the content.",
          "Android: open the Camera app, or Google Lens if your phone has no scanning in the camera. Point at the code and tap the suggestion that appears. Phone brands vary, and some bury the option in a Scan or Lens mode.",
          "If nothing appears on an iPhone, check that Scan QR Codes is switched on under Settings, then Camera. If nothing appears on Android, open the camera settings and look for a QR or Google Lens suggestions option.",
          "Both systems show the result before opening anything, which gives you a chance to read the address first."
        ]
      },
      {
        "heading": "How to Scan a QR Code from a Screenshot or Image",
        "steps": [
          "Save the image to the device you are using. On a phone, take a screenshot of the code or save the picture from the message, email or website.",
          "Open the QR Code Scanner in your browser on that device.",
          "Drop the image onto the page, choose it from your files, or paste it with Ctrl+V if you copied it. The scanner accepts PNG, JPG, WebP, GIF and BMP images.",
          "Read the result. The scanner shows what kind of code it found, such as a web link, Wi-Fi network, contact or email, and lists the fields it could read, along with the raw text.",
          "Use Copy content to copy the text, or check the link carefully and open it. Links are shown with a warning to check the address before you go there."
        ],
        "tip": "Decoding happens in your browser, and the page says the image is never uploaded. That matters for tickets, boarding passes and anything that carries a personal code."
      },
      {
        "heading": "How to Scan with a Camera in the Browser",
        "paragraphs": [
          "The QR Code Scanner also has a Use camera button. Your browser asks for permission first, then the scanner checks the live video repeatedly and stops as soon as it finds a code. The video stays on your device. This is useful on a laptop with a webcam, where there is no camera app that reads QR codes, or when you want the raw content instead of a one-tap action.",
          "If the camera is blocked or missing, the tool says so and suggests uploading an image instead. On a phone you can allow the camera for the site in the browser settings, then try again."
        ]
      },
      {
        "heading": "What a QR Code Can Contain: Quick Reference",
        "paragraphs": [
          "A QR code is just text in a square. What your phone does depends on how that text starts. The QR Code Scanner recognises these common formats and lays them out in readable fields."
        ],
        "bullets": [
          "Web links: text starting with http:// or https://. These are the only ones the scanner offers to open, and only after you click the link.",
          "Wi-Fi: text starting with WIFI:, showing the network name, security type, password and whether the network is hidden.",
          "Contacts: vCard or MeCard text, shown as name, phone, email, organisation and address.",
          "Email, phone and SMS: mailto:, tel: and sms: codes, shown as recipient, number and message.",
          "Locations and events: geo: coordinates and calendar events with title, start, end and place.",
          "Payments: UPI payment codes show the UPI ID, payee, amount and note. Anything else appears as plain text."
        ],
        "tip": "Read a payment code before you approve it. Check the payee name and the amount in your payment app, because a code only carries what its creator put in."
      },
      {
        "heading": "QR Code Not Scanning? Common Problems and Fixes",
        "bullets": [
          "The code is too small or too far away: move closer until the code fills about half the frame. On a screenshot, crop tightly around the code with Crop Image and try again.",
          "The image is blurry: hold still, tap the code on the screen to focus, or retake the screenshot. A blurred, low-resolution picture of a code often cannot be recovered.",
          "Glare or shadows: tilt the phone to avoid reflection from glossy paper or a screen, and turn the torch on in dim places.",
          "The white border is cut off: a code needs a blank margin around it. The scanner tells you to keep that border in view when it finds nothing.",
          "The code is damaged or stylised: logos and colours are fine, but torn, creased or heavily covered areas can make it unreadable. Try another copy of the code.",
          "The code is upside down or sideways: you do not need to rotate it. The scanner tries four rotations on an uploaded image, and phone cameras read codes at any angle.",
          "Light code on a dark background: inverted codes are tried automatically by the scanner. Some camera apps cannot read them, so use an image scan if the camera fails.",
          "A \"no QR code found\" message: crop closer, avoid glare, and keep the white border. If the image is a different kind of barcode, such as the stripes on a product, a QR scanner will not read it."
        ]
      },
      {
        "heading": "How to Scan Safely: Tips for Best Results",
        "bullets": [
          "Check the address before you open it. Look at the full domain, not just the start, and be wary of misspellings, extra words or unfamiliar endings.",
          "Be careful with codes stuck over other codes, on parking meters or on unsolicited letters. Printed stickers can be placed over the original.",
          "Do not enter a password, payment card or login on a page you reached from a code you do not trust. Type the known address into the browser yourself instead.",
          "Prefer to read the content as text when the code is from a stranger. The QR Code Scanner shows the raw text and the type, so you decide whether to open it.",
          "For your own codes, test them on a different phone before printing. The QR Code Generator checks that its code reads back correctly, but a real test is still worth the minute."
        ],
        "tip": "A code that you cannot verify is the same as a link from a stranger. Reading it as text first costs ten seconds and removes the guesswork."
      },
      {
        "heading": "Related Tasks and Tools",
        "paragraphs": [
          "If you want to make a code rather than read one, the QR Code Generator creates codes for links, Wi-Fi, contacts and more, and downloads them as PNG, SVG or PDF. Test the result with the scanner before you print it.",
          "If the picture you need to scan is too wide or has a lot of empty space, Crop Image trims it down to the code so the scanner has less to search. And if what you actually need is the words in an image, such as a printed ticket with no code, Image to Text extracts the text with OCR instead."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do I need an app to scan a QR code on my phone?",
        "a": "Usually not. The Camera app on current iPhones reads QR codes, and most Android phones can do it from the Camera app or through Google Lens. If your camera does not react, check the camera settings first."
      },
      {
        "q": "How do I scan a QR code that is on my phone screen?",
        "a": "Take a screenshot, then load the screenshot into an image-based scanner such as the QR Code Scanner on this site. You cannot aim the same phone camera at its own screen, so reading the saved image is the practical way."
      },
      {
        "q": "How do I scan a QR code from a photo in my gallery?",
        "a": "Open the QR Code Scanner in your browser, choose the photo from your files, and read the result shown on the page. If it finds nothing, crop the picture tighter around the code and try again."
      },
      {
        "q": "Is it safe to scan a QR code?",
        "a": "Scanning itself only reads text. The risk is what the text points to, such as a look-alike website. Read the address before opening it, and never enter payment or login details on a page you reached from a code you do not trust."
      },
      {
        "q": "Why will my QR code not scan?",
        "a": "The common causes are blur, glare, a code that is too small, a missing white border or a damaged print. Move closer, hold steady, add light and keep the whole code in frame. For an image, crop it so the code fills most of the picture."
      },
      {
        "q": "Does the QR Code Scanner upload my image?",
        "a": "No. The page states that decoding happens in your browser and the image is never uploaded. Camera video also stays on your device."
      },
      {
        "q": "Can I scan a QR code on a laptop?",
        "a": "Yes. Upload or paste a screenshot of the code into the QR Code Scanner, or use its Use camera button if your laptop has a webcam. You can then copy the content as text."
      },
      {
        "q": "Can one scan tell me what a Wi-Fi code contains?",
        "a": "Yes. The scanner reads a Wi-Fi code and lists the network name, security type, password and hidden setting. That is handy for recovering a password that you only have as a code."
      }
    ]
  },
  {
    "slug": "how-to-create-a-qr-code-for-a-link",
    "title": "How to Create a QR Code for a Link (Free, No Expiry)",
    "metaTitle": "How to Create a QR Code for a Link (Free, No Expiry)",
    "metaDescription": "Create a QR code for any link in under a minute: paste the URL, test the scan, then download PNG, SVG or PDF. Static codes never expire.",
    "excerpt": "Turn any web address into a QR code that anyone can scan. Here is how to make one, which file to download, how to track visits and what to fix when it will not scan.",
    "category": "Image Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "qr-code-generator",
    "relatedTools": [
      "qr-code-scanner",
      "add-text-to-image",
      "crop-image"
    ],
    "keywords": [
      "how to create a qr code for a link",
      "how do you create a qr code",
      "make a qr code for a url",
      "qr code for a website link",
      "qr code that never expires",
      "qr code for a link with logo",
      "download qr code as svg"
    ],
    "sections": [
      {
        "paragraphs": [
          "To create a QR code for a link, open the QR Code Generator, keep the URL type selected, paste your web address, check the \"Scans OK\" message and download the image as PNG, SVG or PDF. The whole process takes under a minute and needs no account.",
          "The code you get is a static code: the link is written directly into the pattern. That means it never expires and nothing is tracked, but it also means the destination cannot be changed later. This guide covers when that matters, how to build the code, which file to choose and how to fix a code that will not scan."
        ]
      },
      {
        "heading": "When You Need a QR Code for a Link",
        "paragraphs": [
          "A QR code is a bridge between paper (or a screen) and a web page. Typing a long address on a phone is slow and error-prone, while pointing a camera takes a second. That is useful whenever people see the link somewhere they cannot click it.",
          "Typical situations include:"
        ],
        "bullets": [
          "Printed flyers, posters, menus and business cards that point to a website, booking page or portfolio.",
          "Product packaging or manuals that link to instructions, a warranty form or a video.",
          "Slides and presentations, so the audience can open your resources from the room.",
          "Event signs, shop windows and name badges that point to a schedule, a review page or a social profile.",
          "Documents and PDFs that will be printed, where a clickable link would be lost."
        ],
        "tip": "If the link is long, shorten it or use a clean page address first. A shorter address produces a simpler code with larger squares, which scans more reliably at small print sizes."
      },
      {
        "heading": "How to Create a QR Code for a Link Step by Step",
        "paragraphs": [
          "These steps use the QR Code Generator. It runs in your browser, so the address you type is used to draw the code on your device."
        ],
        "steps": [
          "Open the QR Code Generator and make sure the URL type is selected under Basics.",
          "Paste or type your web address into the Website address field. If you leave out https://, the tool adds it for you. It only accepts http and https links.",
          "Optional: fill in utm_source, utm_medium and utm_campaign if you use analytics. They are appended to the link as parameters, so you can see in your analytics which printed piece brought the visit.",
          "Check the preview. A green \"Scans OK\" message means the generated image was decoded back to your exact link. An amber warning means you should raise contrast or error correction, shorten the link or shrink any logo.",
          "Choose your design if you want one (colours, dot style, logo, frame text such as \"Scan me\"), then set the image width.",
          "Click PNG, JPG, SVG or PDF to download. Finally, scan the downloaded file with a phone before you print or publish it."
        ]
      },
      {
        "heading": "QR Code Settings and File Formats Explained",
        "paragraphs": [
          "The generator offers a handful of settings that affect whether your code scans and how it looks in print. These are the ones that matter for a link code."
        ],
        "bullets": [
          "PNG: the default for screens, slides and websites. Image width goes from 128 to 4000 px.",
          "JPG: for places that only accept JPG. It has a white background and no transparency.",
          "SVG: a vector file that stays sharp at any size. Best for signs, banners and anything a designer will place in a layout.",
          "PDF: a print-ready page at 300 DPI, sized to the width you enter in cm or inches. It is a raster image inside a PDF page, so it is not vector.",
          "Error correction: L, M, Q or H. The default is M. With a logo it is forced to High (30%) so the code still reads with the centre covered.",
          "Quiet zone (margin): 0 to 8 modules, default 4. This is the blank border scanners need to find the code. Keep it at 4 for print.",
          "Frame: none, a label bar above or below, or an outline with text of up to 30 characters.",
          "Transparent background: available for PNG and SVG when you place the code on a coloured surface. Keep strong contrast against that surface."
        ],
        "tip": "Use SVG or a large PNG for anything bigger than a business card. Enlarging a small PNG later blurs the edges and makes scanning less reliable."
      },
      {
        "heading": "Static vs Dynamic QR Codes: Will the Link Expire?",
        "paragraphs": [
          "A static code stores the web address itself. As long as the page at that address exists, the code works, and no company sits in the middle that can switch it off. That is why a static code has no expiry date and no subscription.",
          "A dynamic code stores a short redirect address owned by the provider, which then forwards to your page. It lets you change the destination and see scan counts, but it stops working if the subscription ends. The generator on this site makes static codes only, so there is no scan count and no editing.",
          "This is the main decision before you print. If the page address might change, either keep the address stable (a page you control that you can redirect on your own site) or accept that you will need to reprint. For tracking, use the UTM fields and read the results in your own analytics tool."
        ]
      },
      {
        "heading": "Common Problems and How to Fix Them",
        "paragraphs": [
          "Most failures come from a handful of causes. Work through these in order."
        ],
        "bullets": [
          "The code will not scan on screen: the preview needs good contrast. Dark dots on a light background is the safest. Avoid light dots on a dark background, which some scanners cannot read, and low-contrast colour pairs.",
          "The code is too dense: a long link with tracking parameters creates many tiny squares. Shorten the page address, drop unused UTM fields or move to a cleaner URL.",
          "The logo breaks the scan: the logo size slider goes up to 40%. Reduce it, and keep it near 25% or less. The tool warns above 30%.",
          "The printed code fails but the screen version works: it is usually too small or has lost its border. Print at least about 2 cm (0.8 in) wide for close-range scanning, keep the quiet zone and avoid glossy surfaces that reflect light.",
          "The link opens the wrong page: the code is correct and the address is not. Open the link yourself first, then scan the final file and confirm where it lands.",
          "The tool says the content is too long: the link has more data than a QR code can hold. Shorten it or lower the error correction level.",
          "The address is rejected: only http and https links are accepted in URL mode. For a phone number, email or Wi-Fi details, choose the matching type instead."
        ],
        "tip": "Always test the exact file you will print, on two different phones, from the distance people will actually scan from."
      },
      {
        "heading": "Tips for a Link QR Code That Works in the Real World",
        "bullets": [
          "Add a short call to action next to the code, such as \"Scan to book\". People scan more when they know what they get.",
          "Use the frame text feature for a label like \"Scan me\", or add your own text with a separate editor if you need more words.",
          "Keep brand colours dark enough. Check that the code still shows \"Scans OK\" after every colour change.",
          "Do not put the code on a curved or folded surface, or across a fold in a brochure.",
          "Link to a mobile-friendly page. Most people scan on a phone, so a page that needs zooming wastes the scan.",
          "Prefer https links, since phones may show a warning for plain http pages.",
          "Keep a copy of the original link and the SVG file somewhere safe so you can reprint later."
        ]
      },
      {
        "heading": "Related Tasks and Tools",
        "paragraphs": [
          "Once your code is ready, a few other tools on the site can help. The QR Code Scanner reads a code from an image or camera and shows exactly where it points, which is a quick way to double-check a code you did not make yourself.",
          "If you want a caption or instruction on a poster image next to the code, Add Text to Image lets you place words on a picture. And if your screenshot of a code has too much empty space around it, Crop Image trims it before you scan or share it."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I create a QR code for a link for free?",
        "a": "Open the QR Code Generator, paste your link into the Website address field and download the result as PNG, SVG, JPG or PDF. There is no account to create, and the code you get is static, so it does not expire."
      },
      {
        "q": "Does a QR code for a link expire?",
        "a": "Not a static code. The link is stored in the code itself, so it works for as long as the web page exists. Codes that expire are usually dynamic codes tied to a provider subscription."
      },
      {
        "q": "Can I change the link after I print the QR code?",
        "a": "No, not with a static code. The address is part of the pattern, so a different link needs a new code. If you expect changes, point the code at a page on your own site and change where that page leads."
      },
      {
        "q": "Can I track how many people scan my QR code?",
        "a": "The generator does not count scans. You can add utm_source, utm_medium and utm_campaign to the link, then read the visits in your own analytics tool under those names."
      },
      {
        "q": "What file should I download for printing?",
        "a": "Use SVG when a designer or print shop can accept it, because it stays sharp at any size. Otherwise download the PDF at your print width, or a large PNG. Avoid enlarging a small PNG after download."
      },
      {
        "q": "Can I put a logo in the middle of a QR code?",
        "a": "Yes. Upload an image under Logo, and the tool switches error correction to High (30%) so the code can still be read. Keep the logo small, around 25% or less, and check for the \"Scans OK\" message."
      },
      {
        "q": "Why does my QR code say it may not scan?",
        "a": "The tool decoded its own image and did not get your exact link back. Raise the colour contrast, reduce the logo, shorten the link or increase error correction, then check the message again."
      },
      {
        "q": "Does the generator upload my link to a server?",
        "a": "The code is drawn in your browser from the text you enter, and the page shows a preview and a scan check on your device. No account is needed. Avoid putting secrets in a link that you will print on a public sign."
      }
    ]
  },
  {
    "slug": "how-to-convert-image-to-pdf",
    "title": "How to Convert an Image to PDF: PNG, Screenshots and Mixed Photos in One File",
    "metaTitle": "How to Convert Image to PDF: PNG, JPG, WebP, Mixed",
    "metaDescription": "Learn how to convert an image to PDF free in your browser. Combine PNG, JPG, WebP and screenshots into one PDF, set the page order and fix common problems.",
    "excerpt": "Turn a screenshot, a phone photo or a mixed stack of PNG, JPG and WebP files into one PDF. Covers page order, page size, HEIC photos and the mistakes that trip people up.",
    "category": "PDF Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "image-to-pdf",
    "relatedTools": [
      "heic-to-jpg",
      "rotate-image",
      "compress-pdf"
    ],
    "keywords": [
      "how to convert image to pdf",
      "convert image to pdf",
      "png to pdf",
      "screenshot to pdf",
      "combine images into one pdf",
      "multiple images to pdf"
    ],
    "sections": [
      {
        "paragraphs": [
          "To convert an image to PDF, open the Image to PDF tool, add your file or files, put them in the order you want and click Convert. Each image becomes one page, and you download a single PDF. It works the same way on a phone, Windows or Mac because it runs in the browser, so there is nothing to install.",
          "This guide goes beyond JPG. It covers PNG screenshots, WebP images saved from websites, and a mixed folder of different formats going into one document. It also explains how big the PDF pages will be, which catches many people out, and what to do with iPhone HEIC photos, which this tool does not accept directly."
        ]
      },
      {
        "heading": "When Do You Need to Convert an Image to PDF?",
        "paragraphs": [
          "A PDF is the format that most official systems expect. Images are easy to create, but many portals, email systems and print shops handle a single PDF better than a handful of loose pictures."
        ],
        "bullets": [
          "Job, visa or bank forms that accept only one PDF upload, when your documents are photos or screenshots.",
          "Proof of payment, such as a screenshot of a confirmation page or a banking app, that you need to attach to an expense claim.",
          "Several photos of a paper contract that must arrive in page order as one attachment.",
          "A PNG diagram, chart or design mockup that a client wants as a document they can open anywhere.",
          "Images saved as WebP from a website, which some programs cannot open, but any PDF viewer can.",
          "Receipts and notes you want to keep together in a single file rather than 30 separate photos."
        ]
      },
      {
        "heading": "How to Convert an Image to PDF Step by Step",
        "steps": [
          "Open the Image to PDF tool and drag your images into the upload area, or click to choose them. You can add up to 20 images in one go.",
          "Check the file list. The first file in the list becomes page one. Drag a file by its handle, or use its Move up and Move down buttons, until the order is correct.",
          "Click the Convert to PDF button. The PDF is built on your own device and nothing is sent to a server.",
          "Download the result. The file is saved with the name images.pdf, so rename it to something meaningful such as \"rent-agreement.pdf\" straight away.",
          "Open the PDF and flip through every page. Confirm the order, check that nothing is sideways and make sure the text is readable at full zoom before you send it."
        ],
        "tip": "Add your files in the order you need them. The list follows the order the files were selected, so choosing page 1 first saves a lot of dragging later."
      },
      {
        "heading": "Which Image Formats Can You Turn Into a PDF?",
        "paragraphs": [
          "The tool accepts JPG, PNG, WebP, GIF, BMP and AVIF, and you can mix them freely in one batch. How each format is handled is different, and it explains most of the questions people have afterwards.",
          "JPG and PNG files are placed into the PDF as they are, without being redrawn. WebP, GIF, BMP and AVIF files are first drawn by your browser and then placed in the PDF as PNG. That means your browser has to be able to open the file. If it cannot, the tool shows a message naming the file it could not read."
        ],
        "bullets": [
          "JPG / JPEG: embedded directly. Best for photos and scanned pages.",
          "PNG: embedded directly. Best for screenshots, text and diagrams, because edges stay crisp.",
          "WebP, BMP, AVIF: redrawn by the browser and saved in the PDF as PNG.",
          "GIF: only the first frame is used, because a PDF page is a still image. Animation is lost.",
          "HEIC / HEIF from an iPhone: not accepted. Convert the photos to JPG first with the HEIC to JPG tool.",
          "SVG and TIFF: not on the accepted list. Export them as PNG or JPG before you start."
        ]
      },
      {
        "heading": "How Large Will the PDF Pages Be?",
        "paragraphs": [
          "There is no A4 or Letter option. Each page is created to match the pixel dimensions of its image, so a 1200 by 1600 pixel image gives a page of 1200 by 1600 points. A point is 1/72 of an inch, so that page measures about 16.7 by 22.2 inches when displayed at 100 percent.",
          "For viewing on screen this is fine, because PDF viewers zoom to fit the window. It matters when you print. Most printer dialogs have a Fit to page option, and if you turn it on, the page is scaled down to your paper size. If your images have different sizes, the pages in the PDF will also have different sizes, which is normal for a combined file but sometimes looks uneven when scrolling.",
          "The image is never cropped or stretched, and it covers the whole page without margins. If you need a white border around a picture, or a fixed paper size, add that before converting using an image editor, or place the image on a canvas of the right proportions."
        ],
        "tip": "To get pages with consistent proportions, resize or crop all images to the same width and height first. Then every PDF page will have the same shape."
      },
      {
        "heading": "Convert Screenshots and PNG Files to PDF",
        "paragraphs": [
          "Screenshots work well because PNG files are embedded as they are, so sharp text stays sharp. Take the screenshot at the highest scale your device offers, since the PDF cannot add detail that was not in the picture.",
          "On a phone, a long scrolling screenshot is usually one very tall image. That is fine for the PDF, but it becomes a single tall page. If the recipient will print it, crop it into screen-sized pieces and add them as separate images instead.",
          "For documents that include sensitive data, such as account numbers, crop or cover them in the screenshot before conversion. Once the picture is in a PDF, the image data is inside the file and cannot be considered hidden by anything you draw on top later."
        ]
      },
      {
        "heading": "Combine Multiple Images Into One PDF",
        "paragraphs": [
          "Mixed batches are where an image-to-PDF tool saves the most time. You can add a JPG photo of a signed page, a PNG screenshot of an email and a WebP picture saved from a website, and they all go into the same document. There is no need to convert each one and merge the results afterwards.",
          "If you already have separate PDFs to join, the images step is not needed. Merge those with a PDF merger instead, and keep Image to PDF for pictures. Because the tool takes up to 20 images, a longer document needs two passes. Create two PDFs, then join them in order with the Merge PDF tool."
        ]
      },
      {
        "heading": "Common Mistakes and How to Fix Them",
        "paragraphs": [
          "Most problems come from the source files, not the converter. These are the ones that come up most."
        ],
        "bullets": [
          "The page appears sideways: a phone photo can carry a rotation flag that some viewers ignore. Rotate the image with the Rotate Image tool, then convert again and check the first page.",
          "An iPhone photo will not load: it is probably HEIC. Convert it to JPG first with the HEIC to JPG tool, then add the JPG.",
          "The tool says your browser cannot decode a file: the browser could not open that WebP, AVIF or BMP. Try another browser, or re-save the picture as PNG or JPG and add it again.",
          "The pages are in the wrong order: the list order decides the page order. Move files with the handle or arrows, then convert again, as the PDF is not reordered after it is created.",
          "The PDF is far too big to email: a stack of full-size photos produces a large file. Run the finished PDF through Compress PDF, or shrink the images first with Compress Image.",
          "The GIF is not moving: this is expected. Only the first frame goes into a PDF.",
          "You added more than 20 images: the tool stops at 20. Split the images into two groups and join the two PDFs afterwards."
        ]
      },
      {
        "heading": "Tips for the Best Result",
        "bullets": [
          "Photograph paper in even light, with the camera square on to the page, so text is readable and corners are not stretched.",
          "Crop away the table, your fingers and shadows before converting. The PDF will show whatever is in the image.",
          "Name your source files page-01, page-02 and so on, so they are easy to recognise when you pick them.",
          "Use PNG for screenshots and text, JPG for photographs. Avoid saving a screenshot as JPG first, because it adds blur around letters.",
          "Check the file size against the limit of the site you are uploading to before you send it.",
          "Keep the original images until the recipient confirms the PDF is accepted."
        ],
        "tip": "Zoom to 100 percent on the finished PDF and read a line of small text. If you cannot read it, the source images were too small, and a larger original is the only fix."
      },
      {
        "heading": "Related Tasks and Tools",
        "paragraphs": [
          "If your pictures come from an iPhone, run them through the HEIC to JPG tool first, because HEIC files are not accepted by the Image to PDF tool. If a photo is sideways or upside down, the Rotate Image tool fixes it before you convert.",
          "Once the PDF exists, the Compress PDF tool reduces its size for email or form uploads. If you only work with JPG files and want advice that is specific to them, see the separate guide on converting JPG to PDF, which includes combining scanned pages."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I convert an image to PDF for free?",
        "a": "Open the Image to PDF tool, add your image, and click Convert to PDF. The PDF is built in your browser and downloads as images.pdf. You do not need an account or any software."
      },
      {
        "q": "Can I convert a PNG or a screenshot to PDF?",
        "a": "Yes. PNG files are placed in the PDF without being changed, so text and lines stay sharp. You can also mix PNG screenshots with JPG photos in the same document."
      },
      {
        "q": "How do I put multiple images into one PDF?",
        "a": "Add them all at once, up to 20 images. Arrange them in the list with the drag handle or the Move up and Move down buttons, then convert. Each image becomes one page in that order."
      },
      {
        "q": "Does converting an image to PDF lower the quality?",
        "a": "JPG and PNG files are embedded as they are, so they are not recompressed during conversion. WebP, GIF, BMP and AVIF are redrawn by the browser and saved as PNG at their original pixel size. The PDF can still be large because it holds the full image data."
      },
      {
        "q": "Can I convert an iPhone HEIC photo to PDF?",
        "a": "Not directly. HEIC is not on the list of accepted formats, so convert the photo to JPG with the HEIC to JPG tool first, then add the JPG to Image to PDF."
      },
      {
        "q": "What page size does the PDF use?",
        "a": "Each page matches the pixel size of its image, so there is no fixed A4 or Letter size. When you print, use the Fit to page option in your printer settings to scale it to paper."
      },
      {
        "q": "Why is my image upside down or sideways in the PDF?",
        "a": "The photo probably has a rotation flag that some viewers do not apply. Rotate the image with the Rotate Image tool and convert it again. Always check the first page of the PDF before sending."
      },
      {
        "q": "Are my images uploaded when I make the PDF?",
        "a": "The PDF is built in your browser on your own device, so the images are not sent to a server for conversion. Large batches may be slow on an older phone for that reason."
      }
    ]
  },
  {
    "slug": "how-to-make-an-image-black-and-white",
    "title": "How to Make an Image Black and White (Grayscale) Online",
    "metaTitle": "How to Make an Image Black and White Online (Grayscale)",
    "metaDescription": "Learn how to make an image black and white in your browser: steps, supported formats, file limits, and fixes for flat, dark or black-background results.",
    "excerpt": "Turn a colour photo into a black and white image in a few clicks, and learn what happens to format, size and transparency along the way.",
    "category": "Image Guide",
    "readTime": "7 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "grayscale-image",
    "relatedTools": [
      "image-brightness",
      "compress-image",
      "png-to-jpg"
    ],
    "keywords": [
      "how to make an image black and white",
      "convert image to black and white",
      "black and white image converter",
      "make photo grayscale",
      "turn picture black and white"
    ],
    "sections": [
      {
        "paragraphs": [
          "To make an image black and white, open the Grayscale Image tool, add your JPG, PNG or WebP file, click Convert to Grayscale and download the result. The conversion runs in your browser, so you do not need an account or any software.",
          "This guide covers when a grayscale copy is useful, the exact steps, what the tool does to your file format and size, and how to fix the most common problems, such as a flat-looking result or a black background where transparency used to be."
        ]
      },
      {
        "heading": "When Do You Need a Black and White Image?",
        "paragraphs": [
          "Removing colour is a practical step more often than an artistic one. A grayscale copy is smaller to print in many workflows, easier to read as a document, and it hides distracting colour casts.",
          "These are the situations where people usually reach for it:"
        ],
        "bullets": [
          "Printing on a black and white printer. Converting first lets you preview how the picture will really look, instead of leaving the printer driver to decide how reds and blues turn into grey.",
          "Scanned or photographed documents. A photo of a form or receipt has a yellow or blue cast from the room lighting. Removing colour makes the text look cleaner and often compresses better.",
          "Forms and portals that ask for a black and white scan. Some offices state that an upload should be monochrome or grayscale.",
          "Design and presentations. A grayscale version of a logo or product shot shows whether it still works without colour, which matters for fax, photocopies and accessibility.",
          "Artistic photos. Portraits, street shots and landscapes with strong shapes and shadows often look better when colour does not compete with them."
        ],
        "tip": "If a form says 'black and white', check whether it means grayscale (shades of grey) or pure black and white (only two tones). This tool produces grayscale, which keeps all the grey shades."
      },
      {
        "heading": "How to Convert an Image to Black and White: Step by Step",
        "paragraphs": [
          "The Grayscale Image tool on pdfandimage.com works with one image at a time. Follow these steps:"
        ],
        "steps": [
          "Open the Grayscale Image tool and drag your photo into the drop area, or click it to choose a file. Accepted formats are JPG, PNG and WebP, up to 50 MB.",
          "Check the file name that appears. If you picked the wrong image, drop a different one to replace it.",
          "Click Convert to Grayscale. The button changes to Converting while the image is processed on your device.",
          "When the success message appears, click the Download button to save the black and white copy.",
          "Open the saved file and look at it at full size before you use it. If it looks flat, adjust the contrast as described below."
        ],
        "tip": "Your original is never changed. The tool saves a new file with _grayscale added to the name, so you can always go back to the colour version."
      },
      {
        "heading": "What the Tool Does to Your File: Formats, Size and Limits",
        "paragraphs": [
          "Knowing what happens to the file helps you avoid surprises, especially when the result has to meet an upload rule."
        ],
        "bullets": [
          "Supported inputs: JPG, JPEG, PNG and WebP.",
          "Maximum file size: 50 MB per image. Larger files are rejected with a message showing the limit.",
          "One image per run. To convert several pictures, repeat the steps for each one.",
          "Output format: a PNG input is saved as PNG data. JPG and WebP inputs are saved as JPEG at quality 0.92, which is high quality but not lossless.",
          "Dimensions: the width and height in pixels stay the same as the original.",
          "Colour removal: the image is drawn onto a canvas with a 100 percent grayscale filter, which converts each pixel to a shade of grey based on its brightness.",
          "Metadata: the output is redrawn, so camera details and location data from the original file are not carried over.",
          "Processing location: the conversion happens in your browser using the canvas, so the image is not sent to a server to be converted."
        ]
      },
      {
        "heading": "Common Problems and How to Fix Them",
        "paragraphs": [
          "Most problems come from the format rules above or from the nature of the photo itself."
        ],
        "bullets": [
          "The picture looks flat or muddy. Colour often carries contrast: a red flower against green leaves has strong colour contrast but nearly the same brightness once converted. Run the grayscale copy through the Adjust Brightness & Contrast tool and raise contrast a little.",
          "Transparent areas turned black. JPEG cannot store transparency, so a WebP with a see-through background is saved as JPEG and the empty areas are filled with black. Use a PNG source if you need to keep a transparent background, since PNG input stays PNG.",
          "The download name ends in .jpg but I uploaded a PNG. The file name is built with a .jpg ending for every input, even though PNG input keeps PNG data. Rename it to .png if you need the extension to match, or convert it with the PNG to JPG tool if you want a real JPG.",
          "The result still has some colour. The conversion relies on a browser feature that a few older browsers do not support. Try a current version of Chrome, Edge, Firefox or Safari.",
          "The file got larger. A PNG photo converted to grayscale stays a PNG, and PNG photos can be big. Run the result through the Compress Image tool, or save a JPG version of the photo first.",
          "The file is rejected as too large. Reduce it below 50 MB with the Compress Image tool, then convert it.",
          "The image looks rotated compared with the original. Rotate it with the Rotate Image tool and check the preview before you send it."
        ],
        "tip": "If a scan is mostly text, convert it to grayscale and then compress it. Documents without colour usually need fewer bytes to look clean."
      },
      {
        "heading": "Tips for Better Black and White Results",
        "paragraphs": [
          "A good black and white image is more than a colour image with the saturation removed. These habits make a visible difference:"
        ],
        "bullets": [
          "Start with the best source. Grayscale cannot add detail, so a sharp, well exposed original gives the best result.",
          "Look for contrast in shapes and light, not colour. Strong shadows, texture and clear edges survive the conversion well.",
          "Convert first, adjust second. After removing colour, raise contrast or lift the brightness slightly, because the eye reads grey tones differently from colour.",
          "Compare before you commit. Open the colour original and the grayscale copy side by side and make sure faces, text and small details are still easy to read.",
          "Keep both versions. Store the original colour file in case you need it later, and name the grayscale copy clearly.",
          "Check the size limit of where you are uploading. If the grayscale file is over the limit, compress it afterwards rather than shrinking the image before conversion.",
          "For documents, make sure text is still legible at 100 percent zoom. If it is not, the problem was the source photo, and retaking it in better light is the fix.",
          "Use JPG output when you plan to share the image, since JPEG files are widely accepted by email, forms and social media."
        ]
      },
      {
        "heading": "Related Tasks and Tools",
        "paragraphs": [
          "After converting, the Adjust Brightness & Contrast tool is the most useful follow-up, because it lets you rebuild the punch that disappears with colour. The Compress Image tool reduces the file size for email or upload forms, and it is especially useful when a PNG result is larger than you expected.",
          "If you need the grayscale picture as a JPG for a form that insists on it, the PNG to JPG tool converts it. If the end goal is a document, you can put the finished black and white pages into a single file with the Image to PDF tool."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I make a picture black and white for free?",
        "a": "Open the Grayscale Image tool, add your JPG, PNG or WebP image and click Convert to Grayscale. Then download the new file. It runs in your browser and does not need an account."
      },
      {
        "q": "Is grayscale the same as black and white?",
        "a": "In everyday use, yes, but strictly they differ. Grayscale keeps many shades of grey from white to black, while pure black and white has only two tones. This tool produces grayscale, which looks like a classic black and white photo."
      },
      {
        "q": "Can I convert several images to black and white at once?",
        "a": "Not in one run. The tool takes one image at a time, so you convert each file separately. Each run is quick, and every copy is saved with _grayscale in the name."
      },
      {
        "q": "Does converting to black and white reduce the quality?",
        "a": "Pixel dimensions stay the same. JPG and WebP inputs are saved as JPEG at 0.92 quality, which is a small loss that is hard to notice, while PNG input stays PNG. Keep your original in case you need the colour version."
      },
      {
        "q": "Why did the transparent background turn black?",
        "a": "JPEG has no transparency, so transparent areas in a WebP file are filled with black when it is saved as JPEG. Use a PNG source if you need to keep transparency, because PNG input is saved as PNG."
      },
      {
        "q": "Will the grayscale file be smaller than the colour original?",
        "a": "Not always. A grayscale JPEG often ends up a little smaller, but a PNG stays PNG and can be as large as before. If size matters, run the result through the Compress Image tool."
      },
      {
        "q": "Is my photo uploaded when I convert it?",
        "a": "No. The conversion happens in your browser, on your own device, so the image is not sent to a server to be converted. Very large photos may take a moment on an older phone for that reason."
      },
      {
        "q": "How can I make a black and white image look less flat?",
        "a": "Increase the contrast after converting. The Adjust Brightness & Contrast tool lets you raise contrast and lighten or darken the picture. Small steps work best, so check the preview after each change."
      }
    ]
  },
  {
    "slug": "how-to-convert-pdf-bank-statement-to-excel",
    "title": "How to Convert a PDF Bank Statement to Excel",
    "metaTitle": "Convert a PDF Bank Statement to Excel and Check Totals",
    "metaDescription": "Convert a PDF bank statement to Excel, handle scanned statements with OCR, and reconcile the balance so no transaction is missed or misread.",
    "excerpt": "Turn a bank statement PDF into an .xlsx workbook, then prove the result is right by rebuilding the closing balance from the opening balance and every transaction.",
    "category": "PDF Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "pdf-to-excel",
    "relatedTools": [
      "ocr-pdf",
      "unlock-pdf",
      "extract-pdf-pages"
    ],
    "keywords": [
      "convert pdf bank statement to excel",
      "bank statement pdf to excel",
      "pdf bank statement to excel",
      "bank statement to spreadsheet",
      "scanned bank statement to excel"
    ],
    "sections": [
      {
        "paragraphs": [
          "To convert a PDF bank statement to Excel, upload the PDF to the PDF to Excel tool, click \"Convert to Excel\", and download the .xlsx file. The conversion is only half the job: a statement is financial data, so you should also check that the opening balance plus every credit and minus every debit equals the closing balance before you rely on the spreadsheet.",
          "This guide covers when you need the conversion, the exact steps, how scanned or photographed statements differ, the cleanup that almost every statement needs, and a reconciliation check that catches missing or misread rows."
        ]
      },
      {
        "heading": "Why Convert a Bank Statement PDF to Excel?",
        "paragraphs": [
          "Banks usually give you statements as PDFs because a PDF looks identical everywhere and is hard to alter by accident. That is good for record keeping and bad for analysis, since you cannot sort, filter or add up a column inside a PDF page."
        ],
        "bullets": [
          "Bookkeeping and tax preparation: categorising a year of transactions is far quicker with a filter and a SUMIF than with a highlighter.",
          "Budgeting: totals per category (rent, groceries, subscriptions) need the amounts in real cells.",
          "Loan, mortgage or visa applications that ask for a spreadsheet summary of income and spending over several months.",
          "Spotting recurring charges, duplicate payments or fees by sorting on the description or amount column.",
          "Importing into accounting software that accepts spreadsheet or CSV files but not PDFs.",
          "Reconciling your own records against what the bank shows for a given month."
        ],
        "tip": "Before converting, check whether your bank offers a CSV or Excel export in online banking. A native export is cleaner than any PDF conversion. The PDF route is for when the PDF is all you have, such as old statements or statements emailed to you."
      },
      {
        "heading": "How to Convert a PDF Bank Statement to Excel",
        "steps": [
          "Open the PDF to Excel tool on pdfandimage.com and drop in your statement. If the PDF is password-protected, remove the password first with the Unlock PDF tool, using the password you were given.",
          "If the statement is a scan or a photo rather than a digital download, choose the \"Language of scanned pages\" setting that matches the document. Digital statements do not need it.",
          "Click \"Convert to Excel\". The tool converts in your browser first and shows progress while it reads any scanned pages.",
          "Download the .xlsx file and open it in Excel, Google Sheets or LibreOffice.",
          "Compare the first and last transaction rows with the PDF, then run the balance check described below before using any totals."
        ]
      },
      {
        "heading": "Digital Statements vs Scanned Statements",
        "paragraphs": [
          "The quickest way to tell which kind you have is to try selecting a transaction amount in your PDF viewer. If you can highlight the digits, the statement contains real text and the converter can use the text and its position on the page. Statements downloaded from online banking are almost always this kind.",
          "If you can only select the whole page, or nothing at all, the statement is a picture: a scan of a paper statement or a photo taken with a phone. The tool then reads the pages with OCR (optical character recognition) in your browser, using the language you selected, and places the recognised words into cells.",
          "The two cases need different levels of checking. Digital statements are usually accurate and mainly need layout cleanup. Scanned statements can contain misread characters, such as a 5 read as an S, a comma read as a full stop, or a faint minus sign dropped, and printed gridlines in a scan are not rebuilt as cell borders. Every amount in a scanned conversion deserves a closer look, which is exactly what the balance check below is for.",
          "If you want to see the recognised text of a scan before building a table from it, the OCR PDF tool extracts the text on its own."
        ]
      },
      {
        "heading": "What a Converted Statement Usually Looks Like",
        "paragraphs": [
          "Most statements follow the same shape, so you can predict what needs fixing. Expect a header block (bank name, account holder, statement period) above the table, then a row per transaction, then summary lines and legal text below."
        ],
        "bullets": [
          "Date column: may arrive as text such as 03 Nov rather than a true date, especially when the year is missing from each row.",
          "Description column: long merchant names can wrap onto a second line in the PDF, which can show up as a separate row with only a description.",
          "Amount columns: some banks use separate Debit and Credit columns, others use one Amount column with minus signs or \"CR\" and \"DR\" suffixes.",
          "Balance column: a running balance after each transaction, which is very useful for checking your work.",
          "Page furniture: headers, footers, page numbers and \"continued on next page\" lines repeat on every page and can land inside your data.",
          "Multi-page statements: the table continues across pages, so check the last row of one page connects cleanly to the first row of the next."
        ]
      },
      {
        "heading": "How to Check the Numbers Match the Statement",
        "paragraphs": [
          "A reconciliation takes a few minutes and tells you objectively whether the spreadsheet is complete. You need three figures from the PDF: the opening balance, the closing balance, and, if the bank prints them, the total money in and total money out for the period."
        ],
        "steps": [
          "Convert the amount cells to real numbers first (see the next section), otherwise SUM will return 0.",
          "Sum all credits and all debits with SUM or SUMIF. If the statement has a single signed amount column, one SUM of that column gives the net movement.",
          "Calculate opening balance plus credits minus debits. This must equal the closing balance printed on the statement.",
          "Compare your credit and debit totals with the \"total money in\" and \"total money out\" lines on the statement, if present.",
          "If the figures differ, subtract to find the gap. A gap equal to one transaction usually means a missing row. A gap of exactly 9, 90 or 900 often points to a transposed or misread digit."
        ],
        "tip": "If your statement has a running balance column, add a helper column that subtracts each row balance from the previous one. It should equal that row amount. Any row where it does not is the row to inspect."
      },
      {
        "heading": "Cleaning Up the Spreadsheet",
        "paragraphs": [
          "Once the numbers reconcile, tidy the sheet so it works for analysis. These fixes cover most statements."
        ],
        "bullets": [
          "Delete the header and footer rows so row 1 holds your column titles and every row below is a transaction.",
          "Convert text amounts to numbers: remove currency symbols and thousands separators, or use Data > Text to Columns, or multiply the column by 1 in a helper column.",
          "Convert dates: if the year is missing, add it in a helper formula, then format the column as a date so sorting is chronological.",
          "Merge wrapped descriptions: when a description spilled onto its own row, move that text up into the transaction above and delete the empty row.",
          "Turn CR and DR suffixes into positive and negative numbers so one SUM works.",
          "Remove blank rows with a filter on an empty cell, then delete the visible blank rows.",
          "Freeze the top row and apply a table or filter so the data is easy to sort."
        ]
      },
      {
        "heading": "Common Problems and How to Fix Them",
        "bullets": [
          "Columns merged into one cell: the statement uses spaces instead of lines to separate columns. Split the cell with Text to Columns, using a fixed width or a space delimiter, then check descriptions that contain spaces.",
          "Everything shows as text and totals return 0: the amounts include symbols or non-breaking spaces. Use Find and Replace to remove them, or convert with VALUE in a helper column.",
          "Missing transactions: reconcile to find the gap, then compare the rows around the page breaks in the PDF with those in the sheet. Retype the missing row if only one or two are absent.",
          "Wrong digits in a scan: re-scan at a higher resolution, straighten the page and use even lighting, then convert again. Choose the right language setting, since the wrong language setting lowers accuracy on names and punctuation.",
          "Layout not quite right: after a browser conversion, the tool offers an online converter as an alternative. Using it uploads your file, and it is limited to files up to 4 MB, so use it only when you are comfortable with that.",
          "Statement will not open: a password-protected PDF must be unlocked first with the password you were given.",
          "Several accounts in one PDF: extract only the pages for the account you need with the Extract Pages tool, then convert that smaller file."
        ]
      },
      {
        "heading": "File Limits, Privacy and What Happens to Your Statement",
        "paragraphs": [
          "A bank statement holds an account number, your address and every payment you made, so how it is processed matters. On pdfandimage.com the PDF to Excel tool converts the file in your browser first, including reading scanned pages, so for most statements the file never leaves your device.",
          "The file is sent to the online converter only in two cases: when your browser cannot convert the file, or when scanned pages remain that the browser could not read, and you can also choose it yourself with the \"Try the online converter\" link after a browser conversion. The tool tells you when a file is being sent to the online converter. That converter accepts files up to 4 MB, while the browser conversion accepts files up to 100 MB."
        ],
        "bullets": [
          "Maximum file size for the tool: 100 MB. Online fallback: 4 MB.",
          "Input: PDF only. Output: .xlsx workbook named after your file.",
          "Scan language: selectable for scanned pages; digital pages do not use it.",
          "No sign-up is needed.",
          "Treat the downloaded workbook like the original statement: store it somewhere private and delete copies you no longer need."
        ],
        "tip": "If the statement is for a work account, check your organisation's policy before using any online tool. Redact or crop out details you do not need, such as the account number, before converting if the analysis does not require them."
      },
      {
        "heading": "Tips for Best Results",
        "bullets": [
          "Download statements directly from your bank as PDFs instead of printing and scanning them. Real text always beats OCR.",
          "Convert one statement at a time, check it, and only then convert the next, because layouts can change when a bank updates its template.",
          "Keep the original PDF next to the spreadsheet. The PDF is your evidence and the sheet is your working copy.",
          "For a scan, make sure the page is flat, well lit and sharp, and photograph it straight on rather than at an angle.",
          "Use the same column order for every month so you can stack months into one sheet and build a single pivot table.",
          "Add a \"Source month\" column before combining statements so you can trace any row back to its PDF."
        ]
      },
      {
        "heading": "Related Tasks",
        "paragraphs": [
          "If a statement is a scan and you want to read the recognised text before building a table, run it through OCR PDF. If the PDF asks for a password, Unlock PDF removes it when you know the password. If the PDF bundles several accounts or years and you only need a few pages, Extract PDF Pages saves just those pages as a new file, which also makes conversion faster.",
          "For the general method, including a worked example with a small table, see the guide on converting PDF tables to Excel."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I convert a PDF bank statement to Excel for free?",
        "a": "Yes. Open the PDF to Excel tool, add your statement, click \"Convert to Excel\" and download the .xlsx file. It is free and does not require an account."
      },
      {
        "q": "Is it safe to upload a bank statement to a converter?",
        "a": "It depends on where the file is processed. This tool converts in your browser first, including scanned pages, and only sends a file to the online converter when the browser cannot convert it or read a scan, or when you choose that option. Check the on-screen message, and redact details you do not need before converting."
      },
      {
        "q": "Why are all the amounts in my converted statement text instead of numbers?",
        "a": "Currency symbols, thousands separators or trailing CR and DR labels make Excel treat the value as text. Remove the symbols with Find and Replace, or use Text to Columns, and the cells will become numbers that SUM can add up."
      },
      {
        "q": "Can I convert a scanned or photographed bank statement?",
        "a": "Yes. Select the language of the document and the tool reads the pages with OCR in your browser. Scans are less reliable than digital statements, so reconcile the totals and re-scan at higher quality if digits are wrong."
      },
      {
        "q": "How do I know no transactions were missed?",
        "a": "Add opening balance plus total credits minus total debits and compare the result with the closing balance on the statement. If they differ, the gap shows how much is missing or wrong. A running balance column lets you find the exact row."
      },
      {
        "q": "What if my bank statement PDF is password-protected?",
        "a": "Remove the password first with the Unlock PDF tool, using the password your bank gave you. Then convert the unlocked copy. The converter cannot read a protected file without that step."
      },
      {
        "q": "Why did one transaction split across two rows?",
        "a": "Long descriptions wrap onto a second line in the PDF, and the converter can treat that line as its own row. Move the extra text up into the transaction above and delete the leftover row."
      },
      {
        "q": "Should I use CSV instead of converting the PDF?",
        "a": "If your bank offers a CSV or Excel export, use it, since it is the original data and needs no conversion. Convert the PDF when the statement is an older one, was emailed to you, or the bank offers no export."
      }
    ]
  },

  // ── 30 ─
  {
    "slug": "how-to-compress-a-pdf-on-mac",
    "title": "How to Compress a PDF on Mac (Preview and Free Online Options)",
    "metaTitle": "How to Compress a PDF on Mac: Preview & Browser Tool",
    "metaDescription": "Compress a PDF on Mac with Preview's Reduce File Size filter or in your browser with a lossless or target-size option. Compare results first.",
    "excerpt": "Preview can shrink a PDF on your Mac, but its filter is one fixed setting. Learn when it works, when it blurs your pages, and how to hit an exact size limit instead.",
    "category": "PDF Guide",
    "readTime": "9 min read",
    "datePublished": "2026-12-09",
    "dateModified": "2026-12-09",
    "relatedTool": "compress-pdf",
    "relatedTools": [
      "split-pdf",
      "extract-pdf-pages",
      "delete-pdf-pages"
    ],
    "keywords": [
      "how to compress a pdf on mac",
      "reduce pdf size mac",
      "compress pdf preview mac",
      "shrink pdf macbook",
      "preview reduce file size"
    ],
    "sections": [
      {
        "heading": "The quick answer for Mac users",
        "paragraphs": [
          "On a Mac you can open the PDF in Preview, choose File > Export, and pick the Quartz Filter called Reduce File Size. If you need control over the result, or a specific limit such as 200 KB or 1 MB, use the Compress PDF tool in Safari or Chrome instead: it offers a lossless mode and a target-size mode, and it works the same on any Mac.",
          "Neither route is always better. Preview is built in and fast for a quick email attachment. A browser tool gives you a choice between keeping selectable text and shrinking as far as possible, and it tells you whether the size you asked for was reached."
        ]
      },
      {
        "heading": "When you need to compress a PDF on a Mac",
        "paragraphs": [
          "Most people compress a PDF because something rejects it. The reasons are usually concrete, and knowing yours decides which method to use."
        ],
        "bullets": [
          "An application or government portal that caps uploads, often at 200 KB, 500 KB, 1 MB or 2 MB.",
          "An email that bounces because the attachment is over the limit of your provider or the recipient's.",
          "A scan made with a phone or a multifunction printer, where each page is a large photograph.",
          "A slide deck or design export saved as PDF with full-resolution images.",
          "Storing many documents where disk space or sync time matters."
        ],
        "tip": "Find the real limit before you compress. A portal that says 'maximum 1 MB' needs a file under 1 MB, so compress to a little below the number, not exactly to it."
      },
      {
        "heading": "Option 1: Compress a PDF with Preview",
        "paragraphs": [
          "Preview ships with macOS, so there is nothing to install. The filter applies one fixed set of settings and offers no slider, so check the output. It tends to work well on PDFs that carry oversized images and poorly on text-only files."
        ],
        "bullets": [
          "Open the PDF in Preview. If another app opens it, Control-click the file and choose Open With > Preview.",
          "Choose File > Export (not Save).",
          "Open the Quartz Filter menu and choose Reduce File Size.",
          "Change the name or folder so the original is not overwritten, then click Save.",
          "Check the new size in Finder with Get Info, then open the file and zoom in on small text and images."
        ],
        "tip": "Always export to a new name. Preview can replace a file in place, and the Reduce File Size filter often makes images noticeably softer, so you want the original to fall back on."
      },
      {
        "heading": "Option 2: Compress a PDF in your browser (step by step)",
        "paragraphs": [
          "The Compress PDF tool runs in your browser, so Safari, Chrome, Firefox and Edge on a Mac all work. The file is compressed locally and one PDF up to 50 MB is accepted at a time. Keep the tab open until the result appears."
        ],
        "steps": [
          "Open Compress PDF and drag your PDF into the drop area, or click it to choose the file from Finder.",
          "Pick a mode. Lossless (keeps text) rewrites the file structure without lowering image resolution. Target size (strong) aims for a limit: choose a preset chip such as 100 KB, 200 KB, 500 KB, 1 MB or 2 MB, or type a custom value in KB (minimum 20 KB).",
          "Click Compress PDF, or Compress to followed by your chosen size, and wait while the progress counter runs through each page.",
          "Read the message under the result. It either reports how much was saved, says the file is within your limit, or says it could not reach the target and shows the smallest size it got.",
          "Download compressed.pdf, then open it in Preview and check the pages before you upload or send it."
        ]
      },
      {
        "heading": "Lossless or target size: which should you choose?",
        "paragraphs": [
          "Lossless mode is the safer first attempt. It re-saves the PDF with a more compact structure and keeps text selectable, images at their original resolution and links intact. If the rewrite would make the file larger, the tool hands back your original instead, so you never get a bigger file by accident. The cost is that a scan, or a PDF that is already well optimized, may barely shrink.",
          "Target size mode also starts with the lossless attempt. If that already fits your limit, you get it with text preserved. If not, the tool redraws each page as a JPEG image and retries up to six times, adjusting resolution and quality to land under your number. That reaches small sizes, but the text is no longer selectable or searchable, and fine print gets softer."
        ]
      },
      {
        "heading": "Reference: settings, limits and what each method does",
        "bullets": [
          "Preview Reduce File Size: one fixed filter, no size target, no report on whether a limit was met.",
          "Compress PDF, Lossless: keeps text, links and image resolution; the original is returned if no saving is possible.",
          "Compress PDF, Target size: preset limits of 100 KB, 200 KB, 500 KB, 1 MB and 2 MB, or a custom limit of at least 20 KB.",
          "Input limit: one PDF per run, up to 50 MB.",
          "Size units: the target is read as decimal kilobytes (1 KB = 1,000 bytes), which is safe whether the receiving system counts 1,000 or 1,024.",
          "Target-size output: pages become JPEG images, so selectable text is lost and digital signatures no longer apply.",
          "Password-protected PDFs need to be unlocked first by someone allowed to open them."
        ]
      },
      {
        "heading": "Common mistakes and how to fix them",
        "bullets": [
          "The file barely shrank in Lossless mode. It is probably a scan or already optimized. Switch to Target size, or reduce the page count with Extract PDF Pages if the recipient only needs some of them.",
          "The text looks blurry after compressing. The target was too tight for the content. Raise the limit one step, for example from 200 KB to 500 KB, and run it again from your original, not from the compressed copy.",
          "The tool says it could not reach the target. A long or image-heavy document may not fit under a small number. Use the smallest size it reports, split the file with Split PDF, or ask whether the recipient accepts several parts.",
          "Preview's export came out larger than the original. This can happen with PDFs that were already compact. Keep the original and try the browser tool.",
          "Preview saved over your original. If the filter made it unreadable, you cannot undo it after closing, so export under a new name every time.",
          "You compressed a signed document. Rewriting a PDF can break a digital signature. Keep the signed original and ask the recipient whether a compressed copy is acceptable."
        ],
        "tip": "Re-compressing a file that has already been compressed usually compounds the quality loss. Go back to the original each time you change settings."
      },
      {
        "heading": "Tips for the smallest file that still looks right",
        "bullets": [
          "Delete pages you do not need first. Removing a cover sheet or blank pages with Delete PDF Pages is a saving with no quality cost.",
          "Try Lossless before anything else and compare the actual byte sizes in Finder, not the estimate in your head.",
          "For a hard limit, aim for roughly 10% below it, since some systems count slightly differently.",
          "Scan at a sensible resolution next time. Black-and-white text at a moderate resolution is far smaller than a colour photograph of the same page.",
          "After compressing, zoom to 200% in Preview and read the smallest text, such as dates, serial numbers and reference codes.",
          "Keep both versions: the original for records and the compressed one for sending."
        ]
      },
      {
        "heading": "Related tasks",
        "paragraphs": [
          "If a PDF is large because it has many pages, Split PDF breaks it into parts that each fit under a limit, and Extract PDF Pages saves only the pages someone asked for as a new file. If you only need to drop a few pages, Delete PDF Pages removes them and leaves the rest untouched. Do these before compressing, since fewer pages means a smaller file at the same quality.",
          "For limits, mode choices and a worked 200 KB example, see our general guide on how to compress a PDF without losing quality."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I compress a PDF on a Mac without any software?",
        "a": "Open the file in Preview, choose File > Export, set Quartz Filter to Reduce File Size and save under a new name. Alternatively, use a browser-based tool, which needs no installation. Check the result by zooming in before sending it."
      },
      {
        "q": "Why is Preview's Reduce File Size making my PDF look bad?",
        "a": "The filter applies fixed, fairly aggressive image settings and you cannot adjust them. Images and scans soften most. If quality matters, try Lossless mode in the Compress PDF tool, or choose a larger target size so the pages are not squeezed as hard."
      },
      {
        "q": "How can I compress a PDF to a specific size like 200 KB on a Mac?",
        "a": "Preview has no size setting, so use the Compress PDF tool in your browser, choose Target size and select 200 KB or type a custom value. The tool reports whether it reached the limit. If it could not, it shows the smallest size it achieved."
      },
      {
        "q": "Will compressing a PDF on a Mac remove selectable text?",
        "a": "Preview's filter and the Lossless mode generally keep it. Target size mode redraws pages as images when it needs to shrink the file further, which makes text unselectable. Try Lossless first if you need to search or copy text."
      },
      {
        "q": "Is my PDF uploaded when I compress it in the browser?",
        "a": "The Compress PDF tool processes the file in your browser, and it accepts one PDF up to 50 MB. Keep the tab open while it runs. For sensitive documents, still remove pages you do not need to share."
      },
      {
        "q": "Why did my PDF not get smaller at all?",
        "a": "It may already be optimized, or it may be a scan where each page is a large image. In Lossless mode the tool returns your original if rewriting would make it bigger. Use Target size if a smaller file matters more than keeping text selectable."
      },
      {
        "q": "Does the tool work in Safari on a Mac?",
        "a": "Yes. The Compress PDF tool runs in the browser, so Safari, Chrome, Firefox and Edge on macOS can all use it. Downloads land in your usual Downloads folder, where you can open them in Preview to check the pages."
      },
      {
        "q": "Can I compress several PDFs at once?",
        "a": "The Compress PDF tool takes one PDF per run. Compress each file separately and name the outputs clearly. If you want one file instead, combine them with Merge PDF first, then compress the result."
      }
    ]
  },
  {
    "slug": "how-to-convert-word-to-pdf-without-losing-formatting",
    "title": "How to Convert Word to PDF Without Losing Formatting",
    "metaTitle": "Convert Word to PDF Without Losing Formatting",
    "metaDescription": "Convert Word to PDF and keep fonts, tables and page breaks intact. Step-by-step guide, font tips and fixes for layouts that shift after converting.",
    "keywords": [
      "how to convert word to pdf without losing formatting",
      "word to pdf formatting changed",
      "docx to pdf keep layout",
      "word to pdf fonts changed",
      "convert doc to pdf"
    ],
    "excerpt": "Convert your .docx or .doc file to PDF and check three things afterwards: fonts, page breaks and tables. This guide explains why layouts shift, how to prevent it and what to do when they still do.",
    "category": "PDF Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-14",
    "dateModified": "2026-12-14",
    "relatedTool": "word-to-pdf",
    "relatedTools": [
      "compress-pdf",
      "merge-pdf",
      "protect-pdf"
    ],
    "sections": [
      {
        "paragraphs": [
          "To convert Word to PDF without losing formatting, upload the .docx or .doc file to the Word to PDF tool, convert it, then check the first page, any table and the last page of the result before you send it. Most formatting problems come from fonts the converter does not have, so the biggest fix happens before you convert: use common fonts and avoid features that rely on Word itself to lay out the page.",
          "This guide explains what usually changes during conversion, a step-by-step method, a reference of fonts and limits, and fixes for the problems people hit most: shifted page breaks, swapped fonts, broken tables and missing images."
        ]
      },
      {
        "heading": "When do you need to convert Word to PDF?",
        "paragraphs": [
          "A Word file is an editable document that gets laid out again every time it opens, so the same file can look different on another computer. A PDF stores the finished pages instead. That is why PDF is the expected format in these situations:"
        ],
        "bullets": [
          "Job applications and CVs. Recruiters open files on phones and in different Word versions, and a shifted heading or spilled second page looks careless.",
          "Forms, letters and assignments. Many portals only accept PDF, and a PDF stops the recipient accidentally editing your text.",
          "Printing. A PDF prints with the same page breaks everywhere, which matters for booklets, contracts and anything with page numbers.",
          "Email size limits. A PDF is often smaller than a Word file full of images, and you can shrink it further afterwards.",
          "Archiving. A PDF is far more likely to look the same in five years than a document that depends on installed fonts."
        ]
      },
      {
        "heading": "How to convert a Word document to PDF step by step",
        "steps": [
          "Open the Word to PDF tool and drop in your .docx or .doc file, or click to choose it. The upload box accepts files up to 100 MB.",
          "Click \"Convert to PDF\". The tool converts the file in your browser first, so the document stays on your device for most files. Keep the tab open until it finishes.",
          "Download the PDF when the success message appears. The file keeps your original name with a .pdf extension.",
          "Open the PDF and check the first page, any page with a table or image, and the last page. Page count and where each page breaks are the quickest signs of a problem.",
          "If the layout is not right, use the \"Try the online converter\" link under the result. It uploads the file for a second conversion, and only works for files up to 4 MB."
        ]
      },
      {
        "heading": "Why does formatting change when converting Word to PDF?",
        "paragraphs": [
          "A .docx file does not contain pages. It contains text, styles and instructions, and the program that opens it decides where lines wrap and pages break. Convert with a different set of fonts than the one you wrote with, and the wrapping changes. A single wider letter shape can push a line onto the next page and move everything after it.",
          "Fonts are the cause in most cases. If your document uses a font the converter does not have, it substitutes a similar one with different widths. The Word to PDF tool bundles metric-compatible stand-ins for common Office fonts: Carlito for Calibri, Caladea for Cambria, and the Liberation family for Arial, Times New Roman and Courier New, plus DejaVu Sans. Documents in those fonts keep their line breaks closely. Decorative or brand fonts that are not bundled are the ones that drift.",
          "Other causes are less common: manual spacing made with repeated spaces or empty paragraphs, text boxes anchored to unusual positions, and tracked changes that are showing when you do not expect them."
        ],
        "tip": "The quickest test: if your document is in Calibri, Cambria, Arial, Times New Roman or Courier New, expect a close match. If it uses a decorative font, expect the text to be redrawn in a stand-in and check every page."
      },
      {
        "heading": "Reference: supported formats, limits and what to expect",
        "bullets": [
          "Input formats: .docx (Word 2007 and later) and .doc (Word 97 to 2003). Other formats such as .pages or .odt are not accepted, so save them as .docx first.",
          "Upload limit: 100 MB per file, one file per conversion.",
          "Where it runs: in your browser first. If the browser cannot convert the file, the tool falls back to an online converter, but only for files up to 4 MB. Larger files that fail in the browser show an error instead.",
          "Bundled font stand-ins: Carlito, Caladea, Liberation Sans, Liberation Serif, Liberation Mono and DejaVu Sans.",
          "Time limit: a conversion that takes more than about five minutes is stopped.",
          "Password-protected files: not converted. Remove the password in Word first, and the tool tells you when it finds one.",
          "Output: one PDF named after your file. There is no watermark."
        ]
      },
      {
        "heading": "Common mistakes and how to fix them",
        "paragraphs": [
          "These are the problems that come up most often after converting, with a fix for each."
        ],
        "bullets": [
          "Text wraps differently or a page spills over. Cause: a font was swapped. Fix: change the document to Calibri, Arial or Times New Roman, then convert again.",
          "A table runs off the page or columns shrink. Cause: the table width is fixed in a way that depends on Word. Fix: in Word, select the table, choose AutoFit to Window and convert again.",
          "A heading is stranded at the bottom of a page. Cause: the page break moved. Fix: turn on \"Keep with next\" for headings in Word so the heading follows its paragraph.",
          "The conversion says the file is damaged. Cause: the file is corrupted or not a real Word file. Fix: open it in Word, use Save As to a new .docx and convert that copy.",
          "The conversion says the file is password-protected. Fix: open it in Word, remove the password under File, Info, Protect Document, save and convert again.",
          "The file is huge. Cause: full-resolution photos. Fix: after converting, run the PDF through Compress PDF, or shrink the pictures in Word first.",
          "Hyperlinks or page numbers look off. Cause: fields not updated in Word. Fix: press Ctrl+A then F9 in Word to update all fields, save and convert again."
        ]
      },
      {
        "heading": "Tips for the best result",
        "bullets": [
          "Update fields first. Press Ctrl+A then F9 in Word so tables of contents, cross-references and page numbers show their final values.",
          "Use styles, not manual spacing. Heading styles, paragraph spacing and page-break-before settings survive conversion better than extra blank lines or tabs.",
          "Accept tracked changes or switch to Final view. Otherwise comments and revision marks can affect how the text flows.",
          "Embed pictures at a sensible size. Photos around 150 to 200 DPI at their printed size look fine and keep the PDF small.",
          "Check the PDF at 100% zoom before sending, not just in the thumbnail view. Look for orphaned lines at the top of a page.",
          "Keep the original Word file. A PDF is the finished copy, and editing text inside it is much harder than editing the source."
        ],
        "tip": "Run the check on the pages most likely to break: the first page, any page with a table, and the final page. Problems nearly always show up there first."
      },
      {
        "heading": "Related tasks after converting",
        "paragraphs": [
          "Once you have the PDF, three other tools cover the usual next steps. Compress PDF reduces the file when an email or upload form has a size limit. Merge PDF combines several converted documents, such as a CV, cover letter and certificates, into one file in the order you choose. Protect PDF adds a password if the document is confidential.",
          "If you need to go the other way, our guide to PDF to Word conversion explains what to expect when editing a PDF."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I convert Word to PDF without losing formatting?",
        "a": "Use common fonts such as Calibri, Arial or Times New Roman, update fields in Word, then convert with the Word to PDF tool. Check the first page, any tables and the last page of the result. If something shifted, change the font in the original and convert again."
      },
      {
        "q": "Why did my fonts change after converting to PDF?",
        "a": "The converter did not have the font your document uses, so it substituted a similar one. The tool bundles stand-ins for Calibri, Cambria, Arial, Times New Roman and Courier New. Decorative or brand fonts are the ones most likely to be replaced."
      },
      {
        "q": "Is my Word document uploaded when I convert it?",
        "a": "The tool converts in your browser first, so most files never leave your device. Only if the browser cannot convert the file does it use an online converter, and that is limited to files up to 4 MB. A message tells you when your file is being sent."
      },
      {
        "q": "Can I convert a .doc file as well as .docx?",
        "a": "Yes. The tool accepts both .docx and the older .doc format. If a very old .doc looks wrong, open it in Word, save it as .docx and convert that copy."
      },
      {
        "q": "What is the maximum Word file size I can convert?",
        "a": "The upload box accepts files up to 100 MB. Very large or image-heavy documents take longer, and a conversion that runs past about five minutes is stopped. For files over 4 MB, the online fallback is not available."
      },
      {
        "q": "Why does my PDF have more pages than my Word file?",
        "a": "Line wrapping changed slightly, usually because of a swapped font, and pushed text onto an extra page. Switch to a common font, remove empty paragraphs used as spacing and convert again."
      },
      {
        "q": "Can I convert a password-protected Word file?",
        "a": "Not directly. The tool shows a message asking you to remove the password first. Open the file in Word, remove the protection, save it and convert the new copy. You can add a password to the PDF afterwards with Protect PDF."
      },
      {
        "q": "Does converting add a watermark?",
        "a": "No. The output is your document as a plain PDF with no watermark and no sign-up needed."
      }
    ]
  },
  {
    "slug": "how-to-rotate-a-pdf-and-save-it",
    "title": "How to Rotate PDF Pages and Save Them Permanently",
    "metaTitle": "How to Rotate a PDF and Save It Permanently (Free)",
    "metaDescription": "Rotate a PDF and save it so pages stay turned in every viewer. Fix sideways scans, rotate one page or all, and avoid the usual mistakes.",
    "keywords": [
      "how to rotate a pdf and save it",
      "rotate pdf and save permanently",
      "rotate one page in pdf",
      "pdf pages sideways after scanning",
      "rotate pdf pages 90 degrees"
    ],
    "excerpt": "Turning a page in your PDF viewer only changes what you see for now. This guide shows how to rotate pages and save a new PDF that opens the right way up everywhere, plus fixes for the mistakes that trip people up.",
    "category": "PDF Guide",
    "readTime": "8 min read",
    "datePublished": "2026-12-21",
    "dateModified": "2026-12-21",
    "relatedTool": "rotate-pdf",
    "relatedTools": [
      "reorder-pdf-pages",
      "delete-pdf-pages",
      "merge-pdf"
    ],
    "sections": [
      {
        "heading": "How do you rotate a PDF and save it?",
        "paragraphs": [
          "To rotate a PDF and keep the change, you need to produce a new PDF file with the rotation written into it, rather than just turning the page on screen. With the Rotate PDF tool you choose 90° right, 180° or 90° left, pick all pages or specific pages, and download the result as a new file.",
          "The distinction matters because most PDF viewers have a rotate button that only changes your current view. Close the file and it opens sideways again, and anyone you send the original to sees it sideways too. Saving a rotated copy fixes the problem for every viewer, printer and upload form."
        ]
      },
      {
        "heading": "When do you need to rotate a PDF?",
        "paragraphs": [
          "Sideways pages show up in a few predictable places, and knowing which one you are dealing with helps you choose between rotating all pages or only some."
        ],
        "bullets": [
          "Scanned documents. A scanner or phone app fed the paper in landscape, so every page comes out turned 90°. Rotate all pages once.",
          "Mixed-orientation files. A report with portrait text and a landscape spreadsheet page, or a scanned stack where a few sheets were loaded upside down. Rotate only those pages.",
          "Forms and portals. Upload systems for visas, tax returns or job applications often show the first page as a thumbnail, and a sideways thumbnail looks like a rejected file.",
          "Printing. A landscape page in a portrait print job prints small or cut off. Turning it first avoids wasted paper.",
          "Merged files. When you combine documents from different sources, one of them often arrives turned the wrong way."
        ]
      },
      {
        "heading": "How to rotate PDF pages and save the file (step by step)",
        "paragraphs": [
          "The Rotate PDF tool on pdfandimage.com does the rotation in your browser, so the file is not uploaded to a server for this step. It accepts one PDF at a time, up to 50 MB."
        ],
        "steps": [
          "Open the Rotate PDF tool and drag your PDF into the drop area, or click it to choose the file.",
          "Pick the rotation angle: 90° Right turns pages clockwise, 90° Left turns them anticlockwise, and 180° flips them upside down. If a page is sideways with its top on the left, choose 90° Right. If its top is on the right, choose 90° Left.",
          "Choose which pages to rotate. Leave All pages selected to turn the whole document, or select Specific pages and type the page numbers separated by commas, for example 2, 5, 9.",
          "Click Rotate PDF. The tool processes the file in your browser and shows a success message when it is done.",
          "Click the download button to save the file. It is named rotated.pdf, so rename it if you want to keep the original beside it. Open it and scroll through to confirm every page looks right."
        ],
        "tip": "The tool does not show a page preview before you rotate, so work out the direction from the original first. Open the PDF in your viewer, note which pages are wrong and which way they need to turn, then use the same numbers in the tool."
      },
      {
        "heading": "Rotation reference: angles, page numbers and limits",
        "paragraphs": [
          "These are the specifics worth knowing before you start, based on how the tool actually behaves."
        ],
        "bullets": [
          "Angles available: 90° Right (clockwise), 180°, and 90° Left (270° clockwise). There is no free-angle option, because PDF page rotation works in steps of 90°.",
          "Rotation is cumulative. The tool adds your choice to whatever rotation the page already has. A page already turned 90° that you rotate 90° Right again ends up at 180°.",
          "Page numbers start at 1 and are separated by commas, as in 1, 3, 5. Enter each page individually. A range such as 1-3 is not read as a range, so type 1, 2, 3 instead.",
          "Page numbers must exist. If you enter 12 for a 10-page file, the rotation fails and you see an error message.",
          "Typing the same page number twice rotates that page twice, which is an easy way to turn a page 180° by accident.",
          "File limit: one PDF per run, up to 50 MB.",
          "Output: a new file called rotated.pdf. Your original file on your device is not changed.",
          "Page content is not re-drawn. The page is flagged as turned, so text stays text, images keep their quality and the file size stays close to the original."
        ],
        "tip": "For a document where most pages are wrong, rotate all pages first, then run the result through the tool again for the few pages that were already right and are now wrong. That is two quick passes instead of typing a long list."
      },
      {
        "heading": "Common mistakes and how to fix them",
        "paragraphs": [
          "Most problems with rotating come down to a handful of causes. Here is each one with its fix."
        ],
        "bullets": [
          "The page is still sideways after you saved. You probably rotated it only in your viewer. Rotate with the tool and open the downloaded rotated.pdf, not the original file.",
          "The page turned the wrong way. Rotate it again by 180°, or choose the opposite direction, since rotations stack. Do not worry about overshooting, because you can keep adjusting.",
          "Only page 1 rotated when you typed 1-4. A range is not understood. Retype it as 1, 2, 3, 4.",
          "You see Rotation failed. Check that every page number is within the document's page count and that the file is a real PDF. A password-protected file can also fail to load, so remove the password with Unlock PDF first if you have the right to do so.",
          "Everything turned, but only some pages were wrong. You left All pages selected. Switch to Specific pages, or rotate the whole file and then correct the few pages that were right.",
          "The upload was refused because of size. The limit is 50 MB. Compress the PDF first, then rotate the smaller copy.",
          "Text is turned but the print preview is still wrong. Some printers apply their own auto-rotate setting. Switch it off in the print dialog, or choose the paper orientation that matches the page."
        ]
      },
      {
        "heading": "Tips for best results",
        "bullets": [
          "Check page numbers before you type. Viewer page numbers count from the first physical page, and a printed number on the page may differ if the document has a cover or roman-numeral front matter. Use the position in the viewer, not the number printed on the page.",
          "Rotate before you do anything else. If you plan to merge, reorder or add page numbers, fix orientation first so later steps show the pages the way they will end up.",
          "Keep the original. The tool gives you a separate file, so keep the source until you have scrolled through the result.",
          "Test with the destination in mind. If the PDF is for an upload portal, open the downloaded file in a different viewer or in your browser to check that the first page looks right.",
          "Scan correctly next time. In most scanning apps you can lock the orientation or choose portrait before scanning, which saves repeating this step on every document."
        ],
        "tip": "After rotating a scan, zoom in on a line of text. If the text is straight but the page is slightly skewed, that is a scan alignment problem, not a rotation problem, and a 90° step will not fix it."
      },
      {
        "heading": "Related tasks after rotating",
        "paragraphs": [
          "Orientation is often one of several small fixes a PDF needs. Reorder PDF Pages lets you drag pages into the right sequence when a scan came out of order. Delete PDF Pages removes blank or duplicate sheets that a scanner added. Merge PDF joins several corrected files into one document, in the order you choose. Run them in that order and you can turn a messy stack of scans into one clean file in a few minutes."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I rotate a PDF and save it permanently?",
        "a": "Use the Rotate PDF tool, choose the angle and pages, click Rotate PDF and download the result. The downloaded rotated.pdf has the rotation saved inside it, so it opens the same way in any viewer. Turning the page with a viewer's rotate button usually changes only your current view."
      },
      {
        "q": "Can I rotate just one page in a PDF?",
        "a": "Yes. Select Specific pages and type the page number, for example 4. Only that page is turned and the rest of the document stays as it was."
      },
      {
        "q": "Which direction is 90° Right?",
        "a": "90° Right turns the page clockwise, so the top of the page moves toward the right. 90° Left turns it anticlockwise. If you pick the wrong way, run the tool again on the new file with the opposite option."
      },
      {
        "q": "Can I rotate several pages at once, such as pages 2, 5 and 7?",
        "a": "Yes. Type them with commas between them: 2, 5, 7. All the listed pages turn by the same angle. Ranges like 2-7 are not supported, so list each page number."
      },
      {
        "q": "Does rotating a PDF reduce quality or change the file size?",
        "a": "Rotation changes how the page is displayed and does not re-render its content. Text stays selectable and images keep their original quality, so the file size stays close to the original."
      },
      {
        "q": "Is my PDF uploaded when I rotate it?",
        "a": "No. The rotation runs in your browser, so the file stays on your device during this step. You download the finished rotated.pdf straight from the page."
      },
      {
        "q": "Why does my rotated PDF still look sideways in some places?",
        "a": "Check that you opened the new rotated.pdf and not the original. Also check the print dialog, because some printers and programs apply their own auto-rotate option on top of the page's orientation."
      },
      {
        "q": "What is the largest PDF I can rotate?",
        "a": "The upload area accepts one file at a time, up to 50 MB. If yours is bigger, compress it first with Compress PDF, or split it into smaller parts and rotate the part you need."
      }
    ]
  },
  {
    "slug": "what-is-pdf-a-and-when-do-you-need-it",
    "title": "What Is PDF/A? When You Need It and How to Convert",
    "metaTitle": "What Is PDF/A? When You Need It and How to Convert",
    "metaDescription": "PDF/A is an archival PDF format that embeds fonts and colour so files look the same in future. Learn when you need it and how to convert.",
    "keywords": [
      "what is pdf/a",
      "when do you need pdf/a",
      "pdf/a vs pdf",
      "convert pdf to pdf/a",
      "pdf/a-2b",
      "pdf/a for archiving",
      "pdf/a court filing"
    ],
    "excerpt": "PDF/A is a restricted version of PDF built so a document looks the same decades from now. This guide explains what it changes, when an agency or archive asks for it, and how to convert a file in your browser.",
    "category": "PDF Guide",
    "readTime": "9 min read",
    "datePublished": "2026-12-28",
    "dateModified": "2026-12-28",
    "relatedTool": "pdf-to-pdfa",
    "relatedTools": [
      "unlock-pdf",
      "compress-pdf",
      "flatten-pdf"
    ],
    "sections": [
      {
        "heading": "What is PDF/A?",
        "paragraphs": [
          "PDF/A is a version of PDF designed for long-term archiving. It is defined by the ISO 19005 standard, and its main rule is that a file must contain everything needed to display it, so it looks the same in 20 years as it does today.",
          "An ordinary PDF can quietly depend on things outside the file. It may point to a font installed on the author's computer, rely on a colour setting that only some programs understand, or contain features that need a specific viewer. PDF/A removes those dependencies. Fonts are embedded, colour is described in a defined colour space, and features that could change the page over time are not allowed.",
          "The trade-off is that PDF/A is stricter, not fancier. It is not a different file extension and it opens in any PDF viewer. A PDF/A file is simply a PDF that follows extra rules."
        ]
      },
      {
        "heading": "When do you need a PDF/A file?",
        "paragraphs": [
          "Most people meet PDF/A because someone else asks for it. The request usually appears as a line on a submission page, such as \"upload your document as PDF/A\", and it is easy to miss until the upload is rejected. These are the situations where it comes up most often:"
        ],
        "bullets": [
          "Court and legal filings. Many courts and e-filing systems require or prefer PDF/A so that the record stays readable. Check the court's current rules, because requirements differ by country and by court.",
          "Government and tax submissions. Some agencies accept only archival PDFs for applications, tenders and grant reports.",
          "Records retention. Companies that must keep invoices, contracts or tax records for years often store them as PDF/A so the files stay readable after software changes.",
          "Libraries, universities and archives. Theses, journal articles and digitised collections are commonly deposited in an archival format.",
          "Scanned paperwork you want to keep. If you are digitising family or business records, an archival copy is a safer long-term master than a normal PDF."
        ],
        "tip": "Read the exact wording of the request. Some portals say \"PDF/A\" without naming a level, others require a specific one such as PDF/A-1b. If a level is named, make sure it matches what you produce before you upload."
      },
      {
        "heading": "PDF/A versions and levels explained",
        "paragraphs": [
          "PDF/A comes in several parts and conformance levels, which is why the name often looks like \"PDF/A-2b\". The number is the part, based on a different PDF version. The letter is how strict the conformance is. The list below covers what you are most likely to see:"
        ],
        "bullets": [
          "PDF/A-1 is based on PDF 1.4. It is the oldest and strictest part, and does not allow transparency or layers.",
          "PDF/A-2 is based on PDF 1.7. It adds support for transparency, JPEG 2000 images and embedded files that are themselves PDF/A. It is the most widely accepted part today.",
          "PDF/A-3 is also based on PDF 1.7 and additionally allows other file types, such as an XML invoice, to be embedded inside the PDF.",
          "Level b (basic) guarantees the page looks the same when displayed. This is the level most submission portals ask for.",
          "Level a (accessible) also requires a tagged structure so screen readers can follow the document. It needs real tagging work that no automatic converter can invent from a flat file.",
          "Level u (Unicode) adds the guarantee that all text can be mapped to Unicode, which helps with searching and copying."
        ]
      },
      {
        "heading": "How to convert a PDF to PDF/A",
        "paragraphs": [
          "The PDF to PDF/A tool on pdfandimage.com converts one PDF at a time into PDF/A-2b. The conversion runs in your browser using Ghostscript compiled to WebAssembly, so the document is not uploaded to a server for this step. Follow these steps:"
        ],
        "steps": [
          "Open the PDF to PDF/A tool and drop in your PDF, or click the area to browse. The picker accepts one file of up to 50 MB.",
          "If the file asks for a password when you open it, remove the password first with the Unlock PDF tool, using the password you were given, and then come back with the unlocked copy.",
          "Click Convert to PDF/A. The first time you use the tool, the page downloads a conversion engine of roughly 11 MB, which can take a few seconds on a slow connection. After that the conversion starts.",
          "Wait for the message that says the PDF was converted to PDF/A-2b. Large or image-heavy files take longer because the whole file is rewritten.",
          "Download the result. It is named after your original file with -pdfa added, for example report-pdfa.pdf. Keep your original, because the converted copy is a rewritten file."
        ],
        "tip": "The tool always produces PDF/A-2b and does not offer a level picker. If your portal demands PDF/A-1b or PDF/A-3, this output will not match, so confirm what the recipient accepts before converting."
      },
      {
        "heading": "What changes inside the file",
        "paragraphs": [
          "Converting is not just renaming. The file is rewritten, and a few things change that are worth knowing before you send it:"
        ],
        "bullets": [
          "Colour is converted to RGB with an sRGB output profile attached, so every colour is defined inside the file. Documents prepared for professional printing in CMYK will see their colours converted, which can shift how some of them look.",
          "Fonts that the converter can embed are embedded, so text no longer relies on the viewer's installed fonts.",
          "Features PDF/A does not allow are dropped or flattened where the converter can do so safely. Examples are certain scripts, audio and video, and encryption.",
          "Visible content stays: text, images and page layout carry over. Text that was selectable normally stays selectable, but check the result.",
          "File size can go up or down. Embedding fonts and a colour profile adds data, while rewriting can also tidy a file, so compare sizes rather than assuming."
        ]
      },
      {
        "heading": "Common mistakes and how to fix them",
        "paragraphs": [
          "Most failed conversions and rejected uploads come from a short list of problems. Each one has a direct fix:"
        ],
        "bullets": [
          "The tool says the PDF is password-protected. PDF/A does not allow encryption, so the converter cannot read a locked file. Unlock it first with Unlock PDF, then convert the unlocked copy.",
          "The tool says the file could not be read. The PDF may be damaged. Try re-saving or re-exporting it from the program that created it, then convert again.",
          "The conversion fails with a general error. The file may use features the converter cannot handle. Try printing the document to PDF from your viewer to produce a simpler copy, then convert that.",
          "The portal still rejects the file. The portal may be checking for a different level, such as PDF/A-1b, or running a strict validator. Read the rejection message and compare it with the level you produced.",
          "You protected the file after converting. Adding a password after conversion breaks PDF/A, because encryption is not allowed. Apply any password protection only to a separate copy, never to the archival one.",
          "The conversion engine will not load. The first run needs to download the engine, so check your connection and reload the page before trying again."
        ],
        "tip": "Do your editing first and convert last. Merging, compressing, rotating or adding a watermark after conversion rewrites the file again and can remove the PDF/A properties."
      },
      {
        "heading": "Tips for best results",
        "bullets": [
          "Make the file final before converting. Fix page order, orientation and size first, then convert as the very last step.",
          "Keep two copies: the editable original and the PDF/A master. Treat the archival file as read-only.",
          "Flatten forms first. Interactive form fields and annotations behave better once flattened, so run Flatten PDF on filled forms before conversion if the recipient only needs the final look.",
          "Check the output visually. Open the converted file, scroll through every page and look for missing characters, shifted colours and layout changes before you submit it.",
          "Do not expect the tool to certify the file. The converter applies PDF/A settings, but it does not issue a validation report. If a regulator requires proof of compliance, run the file through the validator that body recommends.",
          "Mind the size limit. If a file is above 50 MB, shrink it with Compress PDF or split it into parts before converting."
        ]
      },
      {
        "heading": "Related tasks to do before or after",
        "paragraphs": [
          "PDF/A is usually one step in a longer clean-up. Unlock PDF removes a password you are allowed to remove, which you must do before conversion because PDF/A cannot be encrypted. Compress PDF reduces the size of a large scan before conversion, which helps if the destination has an upload limit. Flatten PDF turns form fields into fixed page content so the archival copy cannot be changed by accident. Run them in that order, convert last, and the finished file is ready to submit or store."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between PDF and PDF/A?",
        "a": "PDF/A is a stricter subset of PDF made for long-term preservation. It requires fonts and colour information to be inside the file and bans features such as encryption and external dependencies. Any PDF viewer can open a PDF/A file."
      },
      {
        "q": "Which PDF/A level does the pdfandimage.com tool create?",
        "a": "It creates PDF/A-2b. The b level means the visual appearance is preserved. There is no option to choose PDF/A-1 or PDF/A-3 in the tool."
      },
      {
        "q": "Is my file uploaded when I convert it to PDF/A?",
        "a": "No. The conversion runs in your browser using a WebAssembly engine, so the PDF stays on your device during this step. The only download is the engine itself, which is fetched the first time you use the tool."
      },
      {
        "q": "Can I convert a password-protected PDF to PDF/A?",
        "a": "Not directly. PDF/A does not allow encryption, and the tool will ask you to unlock the file first. Use the Unlock PDF tool with the password you were given, then convert the unlocked copy."
      },
      {
        "q": "Will converting to PDF/A change how my PDF looks?",
        "a": "Usually very little, but colours are converted to RGB with an sRGB profile, so print-oriented CMYK colours may shift slightly. Fonts are embedded, so text should look the same on any device. Always scroll through the result before you submit it."
      },
      {
        "q": "Does the tool prove that my file is valid PDF/A?",
        "a": "No. It converts the file using PDF/A settings but does not produce a compliance report. If a court or agency requires a validated file, check it with the validator they recommend."
      },
      {
        "q": "Does PDF/A make the file bigger?",
        "a": "It can, because fonts and a colour profile are embedded, but it does not always. The file is rewritten, so the size can go up or down. Compare the sizes, and use Compress PDF first if you are close to an upload limit."
      },
      {
        "q": "Can I edit a PDF/A file afterwards?",
        "a": "You can open it and edit it in most PDF editors, but changes may break the PDF/A properties. Keep the original editable file, make changes there, and convert again to produce a fresh archival copy."
      }
    ]
  }
]

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find(p => p.slug === slug)

export const getAllBlogSlugs = (): string[] =>
  BLOG_POSTS.map(p => p.slug)

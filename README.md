# Certificate Generator

A free, browser-based tool to create participant certificates in bulk. Upload your certificate template, place the signature and the participant name, then download one certificate or hundreds as a ZIP file.

Everything runs inside the user's browser. No certificate, signature or name is ever uploaded to a server.

## Features

- Upload any certificate template (JPG or PNG)
- Upload a signature (transparent PNG works best) and drag it into place
- Drag the participant name anywhere on the certificate
- 15 font families, with size, color and bold options for each text
- Add extra text such as a date, event name or course name
- Two ways to add participants:
  - Type or paste names, one per line
  - Upload an Excel (.xlsx, .xls) or CSV file with names in the first column
- Preview all certificates in a grid, then open any one in full size
- Download a single certificate, or all of them as a ZIP
- Output as PNG or JPG

## Project structure

```
certificate-generator/
├── index.html   # page structure
├── style.css    # design and layout
├── script.js    # all logic
└── README.md    # this file
```

## How to use

1. **Upload the template.** Choose your certificate image in "1. Files".
2. **Upload the signature** (optional) in the same section.
3. **Position everything.** Click or drag the name, signature or any text on the certificate. Use "2. Set up layers" to change the font, size, color and bold for the selected layer.
4. **Add extra text** with "+ Add text" (for example a date). Use "Remove layer" to delete one.
5. **Add participants** in "3. Participants":
   - *Type names*: one name per line, or
   - *Excel/CSV*: upload a file with names in the first column. A header row such as "Name" is skipped automatically.
6. **Check the result.** Click "Preview all certificates" to see every certificate, and click any one to enlarge it. Use Previous and Next, or the left and right arrow keys, to move between them.
7. **Download.** Choose PNG or JPG, then use "Download single" for one certificate or "Bulk ZIP" for all of them. Each file is named after the participant.

## Excel file format

| Name |
|------|
| Rahul Sharma |
| Priya Singh |
| Aman Verma |

- Put names in the first column of the first sheet.
- The first row can be a header (Name, Names, Participant) and it will be skipped.
- Empty rows are ignored.
- If two participants share the same name, the second file is saved with a number added, so nothing gets overwritten.

## Run locally

Open `index.html` in any modern browser. An internet connection is needed because the fonts and libraries load from CDNs.

## Deploy on Vercel

**Option 1: Upload**
1. Put `index.html`, `style.css` and `script.js` in one folder.
2. Go to vercel.com, create a new project and upload the folder.
3. Select "Other" as the framework, leave the build command and output directory empty, and deploy.

**Option 2: GitHub**
1. Push the files to a GitHub repository.
2. In Vercel, choose "Import Project" and select the repository.
3. Framework preset: "Other". Deploy.

**Option 3: Command line**
```
npx vercel
npx vercel --prod
```

Share the link Vercel gives you. Anyone can use the tool for free.

## Tips

- Use a high-resolution template. The output has the same size as the template.
- Use a transparent PNG for the signature so no white box appears on the certificate.
- Always click "Preview all certificates" before running the bulk download to check fonts, spacing and long names.
- Very long names may need a smaller font size.
- On phones, large templates or 1000+ names can be slow. A laptop is recommended for big batches.

## Libraries and fonts used

- [SheetJS](https://sheetjs.com/) (xlsx 0.18.5) to read Excel and CSV files
- [JSZip](https://stuk.github.io/jszip/) (3.10.1) to build the ZIP file
- Google Fonts: Poppins, Montserrat, Playfair Display, Great Vibes, Dancing Script, Pacifico, Lobster, Roboto, Lato, Oswald, Merriweather, Raleway, Caveat, Cinzel, Sacramento

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Fonts look wrong in the preview | Wait a second for the fonts to load, then change the font once to refresh |
| Nothing happens on download | Upload a template and add at least one name first |
| Excel names are not picked up | Make sure the names are in the first column of the first sheet |
| Signature has a white box | Use a PNG with a transparent background |
| Bulk ZIP is slow | Use a smaller template image or process fewer names at a time |

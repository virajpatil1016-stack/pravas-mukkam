प्रवास मुक्काम - कसं चालवायचं

1. Node.js (18 किंवा नवीन) install करा.
2. Google Cloud Console मध्ये project बनवा, billing सुरू करा,
   "Places API (New)" enable करा आणि API key बनवा. Key ला restrictions लावा.
3. या folder मध्ये terminal उघडा:
     Mac/Linux:          GOOGLE_KEY=तुमची_key node server.js
     Windows PowerShell: $env:GOOGLE_KEY="तुमची_key"; node server.js
4. Browser मध्ये http://localhost:3000 उघडा.

Online टाकताना: Node चालणारं hosting निवडा आणि GOOGLE_KEY
त्याच्या environment variables मध्ये टाका. Key code मध्ये लिहू नका.
Google ने खर्च वाढू नये म्हणून quota/budget alert लावा.

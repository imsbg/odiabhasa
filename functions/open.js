export async function onRequest(context) {
  const url = new URL(context.request.url);
  const params = url.searchParams;

  // 1. Default App Metadata
  let newTitle = "ଓଡ଼ିଆ ଭାଷା ଆପ୍";
  let newDesc = "ଆମ ଭାଷା, ଆମ ପରିଚୟ | ଓଡ଼ିଆ ଶିଖିବା ପାଇଁ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ଆପ୍";
  let newImage = "https://imsbg.github.io/odiabhasa/images/app.png";

  // 2. Complete Route Map (?Bahi + all uppercase routes)
  const titleMap = {
    // Main
    HOME: "ମୁଖ୍ୟ ପୃଷ୍ଠା",
    MENU: "ମେନୁ",
    ABOUT: "ଆପ୍ ବିଷୟରେ",
    ODIA_CALENDAR: "ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର",
    HARMONIUM: "ହାରମୋନିୟମ୍",

    // Odia Learning
    SWARA: "ସ୍ୱରବର୍ଣ୍ଣ",
    BYANJANA: "ବ୍ୟଞ୍ଜନବର୍ଣ୍ଣ",
    SANKHYA: "୧ ରୁ ୧୦୦ ପର୍ଯ୍ୟନ୍ତ ସଂଖ୍ୟା",
    YUKTA: "ଯୁକ୍ତାକ୍ଷର",
    MATRA: "ମାତ୍ରା",
    PHALA: "ଫଳା",
    BARNA_PARICHAYA: "ବର୍ଣ୍ଣ ପରିଚୟ",
    MADHU_BARNABODHA: "ଛବିଳ ମଧୁ ବର୍ଣ୍ଣବୋଧ",
    WRITING: "ଓଡ଼ିଆ ଅକ୍ଷର ଲେଖି ଶିଖନ୍ତୁ",

    // School Books
    SCHOOL_BOOKS: "ବିଦ୍ୟାଳୟ ବହି",
    CLASS_1: "ପ୍ରଥମ ଶ୍ରେଣୀ ବହି",
    CLASS_2: "ଦ୍ୱିତୀୟ ଶ୍ରେଣୀ ବହି",
    CLASS_3: "ତୃତୀୟ ଶ୍ରେଣୀ ବହି",
    CLASS_4: "ଚତୁର୍ଥ ଶ୍ରେଣୀ ବହି",
    CLASS_5: "ପଞ୍ଚମ ଶ୍ରେଣୀ ବହି",
    CLASS_6: "ଷଷ୍ଠ ଶ୍ରେଣୀ ବହି",
    CLASS_7: "ସପ୍ତମ ଶ୍ରେଣୀ ବହି",
    CLASS_8: "ଅଷ୍ଟମ ଶ୍ରେଣୀ ବହି",
    CLASS_9: "ନବମ ଶ୍ରେଣୀ ବହି",
    CLASS_10: "ଦଶମ ଶ୍ରେଣୀ ବହି",

    // Ganita & Utilities
    GANITA: "କୁନି ଗଣିତ",
    GAMES_CATEGORY: "ଖେଳ ବିଭାଗ",
    LEARNING_CATEGORY: "ଶିକ୍ଷା ବିଭାଗ",
    UTILITY_CATEGORY: "ଉପଯୋଗିତା ବିଭାଗ",
    LEARNING_PANIKIA: "ପଣିକିଆ",
    LEARNING_ORDINALS: "କ୍ରମବାଚକ ସଂଖ୍ୟା",
    LEARNING_COUNTING: "ଗଣତି ଶିକ୍ଷା",
    GAME_MATH_QUIZ: "ଗଣିତ ପ୍ରଶ୍ନୋତ୍ତର",
    GAME_LOGIC: "ନିଖୋଜ ସଂଖ୍ୟା",
    GAME_WORD_PROBLEM: "ଗାଣିତିକ କାହାଣୀ",
    GAME_SUDOKU: "ସୁଡୋକୁ ଖେଳ",
    GAME_FTMN: "ନମ୍ବର ଖେଳ",
    GAME_SLIDING_PUZZLE: "ସ୍ଲାଇଡିଂ ପଜଲ୍",
    UTILITY_CALCULATOR: "କାଲକୁଲେଟର",
    UTILITY_CONVERTER: "ୟୁନିଟ୍ କନଭର୍ଟର",
    UTILITY_NUM_TO_TEXT: "ସଂଖ୍ୟାରୁ ଅକ୍ଷର",
    UTILITY_DIGITAL_BAJARA: "ଡିଜିଟାଲ୍ ବଜାର",

    // History, Culture & Library
    HISTORY_ODISHA: "ଓଡ଼ିଶାର ଇତିହାସ",
    HISTORY_LANG: "ଓଡ଼ିଆ ଭାଷାର ଇତିହାସ",
    LIPYANTARA: "ଲିପ୍ୟନ୍ତର",
    ASA_JANIBA: "ଆସ ଜାଣିବା",
    Bahi: "ପାଠାଗାର (ଓଡ଼ିଆ ବହି)",
    PURUNA_BAHI: "ପୁରୁଣା ବହି",
    BOOK_READER: "ବହି ପଢିବା"
  };

  // CASE A: Specific Book (?Bahi=amagouraba)
  if (params.has("Bahi") && params.get("Bahi").trim() !== "") {
    const bookId = params.get("Bahi").trim();

    try {
      const jsonUrl = `https://sbgb.pages.dev/ବହି/ଖାତା/${encodeURIComponent(bookId)}.json`;
      const bookRes = await fetch(jsonUrl);

      if (bookRes.ok) {
        const bookData = await bookRes.json();
        newTitle = bookData.title || "ଓଡ଼ିଆ ବହି";
        newDesc = bookData.author
          ? `ଲେଖକ: ${bookData.author} | ଓଡ଼ିଆ ଭାଷା ଆପ୍ ରେ ${newTitle} ବହି ପଢ଼ନ୍ତୁ`
          : `ଓଡ଼ିଆ ଭାଷା ଆପ୍ ରେ ${newTitle} ବହି ପଢ଼ନ୍ତୁ`;

        if (bookData.coverpage) {
          newImage = bookData.coverpage;
        }
      } else {
        newTitle = "ଓଡ଼ିଆ ବହି";
      }
    } catch (err) {
      newTitle = "ଓଡ଼ିଆ ବହି";
    }
  }
  // CASE B: Static Category (?Bahi, ?HOME, ?SWARA, ?CLASS_1, etc.)
  else if (url.search.length > 1) {
    const rawKey = decodeURIComponent(url.search.substring(1).split("&")[0].split("=")[0]);
    const matchedTitle = titleMap[rawKey];

    if (matchedTitle) {
      newTitle = matchedTitle;
      newDesc = `ଓଡ଼ିଆ ଭାଷା ଆପ୍ ରେ ${newTitle} ଦେଖିବା ପାଇଁ ଏଠାରେ କ୍ଲିକ୍ କରନ୍ତୁ`;
    }
  }

  // Transform HTML Metadata
  const response = await context.next();

  return new HTMLRewriter()
    .on("title", {
      element(e) {
        e.setInnerContent(`${newTitle} | ଓଡ଼ିଆ ଭାଷା`);
      }
    })
    .on('meta[name="description"]', {
      element(e) {
        e.setAttribute("content", newDesc);
      }
    })
    .on('meta[property="og:title"]', {
      element(e) {
        e.setAttribute("content", newTitle);
      }
    })
    .on('meta[property="og:description"]', {
      element(e) {
        e.setAttribute("content", newDesc);
      }
    })
    .on('meta[property="og:image"]', {
      element(e) {
        e.setAttribute("content", newImage);
      }
    })
    .on('meta[property="og:url"]', {
      element(e) {
        e.setAttribute("content", url.toString());
      }
    })
    .on('meta[name="twitter:title"]', {
      element(e) {
        e.setAttribute("content", newTitle);
      }
    })
    .on('meta[name="twitter:description"]', {
      element(e) {
        e.setAttribute("content", newDesc);
      }
    })
    .on('meta[name="twitter:image"]', {
      element(e) {
        e.setAttribute("content", newImage);
      }
    })
    .transform(response);
}

/* Felsökaren – uppgifterna. Teknik åk 7–9, TK.7-9.2.1. */
window.FELSOK = {
  NIVÅER: [
    { namn: "Delarna", intro: "Nivå ett. Delarna. Tryck på den del av systemet som frågan handlar om." },
    { namn: "Var är felet?", intro: "Nivå två. Var är felet? Läs ledtråden och tryck på den del som är trasig eller avstängd." },
    { namn: "Vad hänger ihop?", intro: "Nivå tre. Vad hänger ihop? Tryck på den del som frågan pekar ut." }
  ],
  UPPGIFTER: [
    /* ---------- nivå 1: delarna ---------- */
    {
      niva: 0, system: "Mobilnätet",
      fraga: "Du ringer. Vilken del tar emot mobilens svaga radiosignal och skickar den vidare?",
      noder: [
        { namn: "Mobil", ikon: "mobil" },
        { namn: "Mast", ikon: "mast" },
        { namn: "Kärnnät", ikon: "nat" },
        { namn: "Annan mobil", ikon: "mobil" }
      ],
      ratt: 1,
      forklaring: "Masten är en basstation. Antennerna tar emot och skickar radiosignaler till mobilerna i området, och en förbindelse leder signalen vidare in i nätet."
    },
    {
      niva: 0, system: "Vattnet i huset",
      fraga: "Vilken del håller trycket så att vattnet orkar upp på översta våningen?",
      noder: [
        { namn: "Vattenverk", ikon: "verk" },
        { namn: "Pump", ikon: "pump" },
        { namn: "Vattentorn", ikon: "torn" },
        { namn: "Servisledning", ikon: "ror" },
        { namn: "Kran", ikon: "kran" }
      ],
      ratt: 2,
      forklaring: "Vattentornet står högt, och vattnet i det ger tryck åt ledningarna. När kranen öppnas trycker höjden vattnet upp till husen."
    },
    {
      niva: 0, system: "Elnätet",
      fraga: "Vilken del sänker spänningen från kraftledningen till den nivå som hemmen använder?",
      noder: [
        { namn: "Kraftverk", ikon: "verk" },
        { namn: "Upptransformator", ikon: "transformator" },
        { namn: "Kraftledning", ikon: "stolpe" },
        { namn: "Nätstation", ikon: "skap" },
        { namn: "Elcentral", ikon: "skap" }
      ],
      ratt: 3,
      forklaring: "Nätstationen är den lilla transformatorstationen nära husen. Där sänks spänningen från kraftledningens tusentals volt till de nivåer som används i hemmen."
    },
    {
      niva: 0, system: "Godstransporten",
      fraga: "Var lyfts godset över från lastbil till tåg?",
      noder: [
        { namn: "Lastbil", ikon: "lastbil" },
        { namn: "Omlastningsterminal", ikon: "terminal" },
        { namn: "Godståg", ikon: "tag" },
        { namn: "Budbil", ikon: "bud" }
      ],
      ratt: 1,
      forklaring: "På en omlastningsterminal möts lastbil och tåg. Containrar och trailers lyfts mellan fordonen, och terminalen sorterar godset vidare."
    },
    {
      niva: 0, system: "Internet hemma",
      fraga: "Vilken del fördelar internet till flera enheter i hemmet?",
      noder: [
        { namn: "Fiberkabel", ikon: "ror" },
        { namn: "Fiberbox", ikon: "skap" },
        { namn: "Router", ikon: "router" },
        { namn: "Surfplatta", ikon: "dator" }
      ],
      ratt: 2,
      forklaring: "Routern skickar trafiken mellan hemmet och nätet och delar ut adresser, så att flera enheter kan använda samma anslutning."
    },

    /* ---------- nivå 2: var är felet ---------- */
    {
      niva: 1, system: "Vattnet i huset",
      fraga: "Kranen är torr, men grannarna har vatten. Var sitter felet?",
      noder: [
        { namn: "Vattenverk", ikon: "verk" },
        { namn: "Huvudledning", ikon: "ror" },
        { namn: "Servisledning", ikon: "ror" },
        { namn: "Kran", ikon: "kran" },
        { namn: "Avlopp", ikon: "avlopp" }
      ],
      ratt: 2,
      forklaring: "Vattenverket och huvudledningen fungerar, eftersom grannarna har vatten. Då återstår servisledningen – den egna ledningen från gatan in till huset."
    },
    {
      niva: 1, system: "Elnätet",
      fraga: "Bara köket är mörkt, resten av huset har el. Var sitter felet?",
      noder: [
        { namn: "Kraftverk", ikon: "verk" },
        { namn: "Nätstation", ikon: "transformator" },
        { namn: "Elcentral", ikon: "skap" },
        { namn: "Spis", ikon: "el" },
        { namn: "Lampor", ikon: "lampa" }
      ],
      ratt: 2,
      forklaring: "När bara en del av huset saknar el har en säkring i elcentralen löst ut. Elcentralen delar upp huset i flera kretsar, och varje krets har sin egen säkring."
    },
    {
      niva: 1, system: "Internet hemma",
      fraga: "Datorn med kabel har internet, men telefonen hittar inget wifi. Var sitter felet?",
      noder: [
        { namn: "Fiberkabel", ikon: "ror" },
        { namn: "Fiberbox", ikon: "skap" },
        { namn: "Router", ikon: "router" },
        { namn: "Dator med kabel", ikon: "dator" },
        { namn: "Telefon", ikon: "mobil" }
      ],
      ratt: 2,
      forklaring: "Kabeln och fiberboxen fungerar, eftersom datorn har internet. Det är routerns trådlösa del som inte sänder – wifi-delen är avstängd eller trasig."
    },
    {
      niva: 1, system: "Järnvägen",
      fraga: "Signalen är röd och tåget står stilla, men spåret är fritt. Vilken del styr signalen?",
      noder: [
        { namn: "Räls", ikon: "ror" },
        { namn: "Ställverk", ikon: "skap" },
        { namn: "Signal", ikon: "signal" },
        { namn: "Tåg", ikon: "tag" }
      ],
      ratt: 1,
      forklaring: "Ställverket är järnvägens kontrollsystem. Det ställer växlar, håller reda på var tågen är och sätter signalerna – en röd signal betyder att ställverket inte har gett klartecken."
    },
    {
      niva: 1, system: "Mobilnätet",
      fraga: "Ingen i byn får täckning, och masternas lampor har slocknat. Var sitter felet?",
      noder: [
        { namn: "Mobil", ikon: "mobil" },
        { namn: "Mast", ikon: "mast" },
        { namn: "Kärnnät", ikon: "nat" },
        { namn: "Larmcentral", ikon: "verk" }
      ],
      ratt: 1,
      forklaring: "Masten ger täckning åt hela byn. När lamporna på masterna slocknar har de tappat strömmen, och då når signalen ingen mobil."
    },

    /* ---------- nivå 3: vad hänger ihop ---------- */
    {
      niva: 2, system: "Mobilnätet",
      fraga: "Vilken del förbinder masterna med varandra?",
      noder: [
        { namn: "Mobil", ikon: "mobil" },
        { namn: "Mast", ikon: "mast" },
        { namn: "Kärnnät", ikon: "nat" },
        { namn: "Mast", ikon: "mast" },
        { namn: "Mobil", ikon: "mobil" }
      ],
      ratt: 2,
      forklaring: "Kärnnätet är fiberförbindelserna mellan masterna och växlarna. Utan det når en mobil bara de mobiler som har täckning från samma mast."
    },
    {
      niva: 2, system: "Elnätet",
      fraga: "Vilken del höjer spänningen innan elen skickas ut på kraftledningen?",
      noder: [
        { namn: "Kraftverk", ikon: "verk" },
        { namn: "Upptransformator", ikon: "transformator" },
        { namn: "Kraftledning", ikon: "stolpe" },
        { namn: "Nätstation", ikon: "skap" },
        { namn: "Hem", ikon: "lampa" }
      ],
      ratt: 1,
      forklaring: "Hög spänning ger lägre förlust när elen färdas långt. Upptransformatorn vid kraftverket höjer spänningen, och nätstationen nära hemmen sänker den igen."
    },
    {
      niva: 2, system: "Vattnet i huset",
      fraga: "Vilken del renar vattnet innan det släpps tillbaka till naturen?",
      noder: [
        { namn: "Vattenverk", ikon: "verk" },
        { namn: "Ledning", ikon: "ror" },
        { namn: "Kran", ikon: "kran" },
        { namn: "Avlopp", ikon: "avlopp" },
        { namn: "Reningsverk", ikon: "verk" }
      ],
      ratt: 4,
      forklaring: "Efter kranen går vattnet till avloppet och vidare till reningsverket, som tar bort föroreningar innan det rena vattnet släpps ut i en sjö eller ett vattendrag."
    },
    {
      niva: 2, system: "Godstransporten",
      fraga: "Vilken del behövs för att godset ska byta från tåg till budbil?",
      noder: [
        { namn: "Lastbil", ikon: "lastbil" },
        { namn: "Terminal", ikon: "terminal" },
        { namn: "Godståg", ikon: "tag" },
        { namn: "Budbil", ikon: "bud" }
      ],
      ratt: 1,
      forklaring: "Terminalen är knutpunkten. Där lastas godset av tåget och över till budbilen, och där sorteras paketen för vidare transport."
    },
    {
      niva: 2, system: "Internet hemma",
      fraga: "Fibern kommer in i huset. Vilken del gör om ljussignalerna till signaler som datorn förstår?",
      noder: [
        { namn: "Fiberkabel", ikon: "ror" },
        { namn: "Fiberbox", ikon: "skap" },
        { namn: "Router", ikon: "router" },
        { namn: "Dator", ikon: "dator" }
      ],
      ratt: 1,
      forklaring: "Fiberboxen, ibland kallad ONT, omvandlar ljuset i fibern till elektriska signaler. Routern skickar sedan vidare dem till datorer och telefoner."
    }
  ],
  RATT: "Rätt!",
  FEL1: "Inte den. Titta på ledtråden och försök igen.",
  FEL2: "Snart rätt. Den del som pulserar är svaret.",
  NIVÅ_KLAR: "Nivån är klar. Nu väntar nästa.",
  ALLA_KLARA: "Alla tre nivåerna är klara!",
  SLUT_RAD: "Du har hittat delarna i mobilnätet, elnätet, vattnet, järnvägen och internet."
};

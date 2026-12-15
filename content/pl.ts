import { galleryPhotos } from "./gallery";
import { company, contact } from "./config";

export const pl = {
  meta: {
    title: "Międzynarodowy transport pojazdów | Matcar Białystok",
    description: "Transport samochodów osobowych, motocykli i jachtów na terenie Unii Europejskiej. Ustal trasę i termin przewozu z zespołem Matcar w Białymstoku.",
    locale: "pl_PL",
  },
  nav: {
    start: "Strona główna",
    "o-firmie": "O firmie",
    realizacje: "Realizacje",
    kontakt: "Kontakt",
  },
  menu: "Menu",
  close: "Zamknij",
  top: "Wróć na górę",
  quote: "Zapytaj o transport",
  hero: {
    label: "Międzynarodowy transport",
    first: "Transport, któremu",
    second: "możesz",
    accent: "zaufać.",
    description: "Specjalizujemy się w bezpiecznym transporcie samochodów osobowych, motocykli, jachtów i innych wartościowych ładunków na terenie całej Europy.",
    gallery: "Zobacz realizacje",
    scroll: "Poznaj Matcar",
    previous: "Poprzedni kadr",
    next: "Następny kadr",
    frames: [
      { src: "scania", alt: "Autotransporter Matcar z samochodami o zachodzie słońca" },
      { src: "sport", alt: "Czerwone samochody sportowe na górnym pokładzie autotransportera" },
    ],
  },
  about: {
    title: "Z Białegostoku",
    accent: "w całą Europę.",
    description: "Tu mieści się nasze biuro. Stąd planujemy przewozy dla klientów indywidualnych, salonów i firm w całej Unii Europejskiej.",
    detail: "Odbieramy pojedyncze auta i całe partie pojazdów. Zanim ruszymy w drogę, ustalamy z Tobą termin dostawy i dobieramy zestaw do ładunku.",
    more: "Zobacz ofertę",
  },
  map: {
    label: "Mapa obsługiwanych kierunków",
    hint: "Niemcy, Francja, Hiszpania i Włochy. Kliknij kraj lub miasto, aby zobaczyć szczegóły i przejść do strony kierunku.",
    directions: "Kierunki transportu",
    cities: "Miasta",
    origin: "Białystok",
    countries: {
      germany: {
        slug: "niemcy",
        to: "do Niemiec",
        name: "Niemcy",
        description: "Przewozimy samochody osobowe, motocykle i jachty do Niemiec i z powrotem. Dobieramy lawetę lub autotransporter do liczby i wymiarów pojazdów.",
        cities: [
          { key: "berlin", name: "Berlin" },
          { key: "munich", name: "Monachium" },
        ],
      },
      france: {
        slug: "francja",
        to: "do Francji",
        name: "Francja",
        description: "Organizujemy transport aut, motocykli i jachtów do Francji i z Francji. Podaj miejscowość odbioru, termin oraz informacje o pojeździe lub jednostce.",
        cities: [
          { key: "paris", name: "Paryż" },
          { key: "lyon", name: "Lyon" },
        ],
      },
      spain: {
        slug: "hiszpania",
        to: "do Hiszpanii",
        name: "Hiszpania",
        description: "Przewozimy pojazdy i jachty do Hiszpanii i z powrotem. Przy kilku samochodach wskaż modele, liczbę sztuk oraz adresy dostawy.",
        cities: [
          { key: "madrid", name: "Madryt" },
          { key: "barcelona", name: "Barcelona" },
        ],
      },
      italy: {
        slug: "wlochy",
        to: "do Włoch",
        name: "Włochy",
        description: "Realizujemy przewozy samochodów, motocykli i jachtów do Włoch i z Włoch. Jachty odbieramy również z marin, po ustaleniu warunków załadunku.",
        cities: [
          { key: "rome", name: "Rzym" },
          { key: "milan", name: "Mediolan" },
        ],
      },
    },
  },
  directions: {
    label: "Kierunek",
    citiesLabel: "Popularne miasta",
    faqLabel: "Najczęstsze pytania",
    otherDirections: "Pozostałe kierunki",
    otherServices: "Inne usługi w tym kierunku",
    backToService: "Zobacz całą usługę",
    previousDirection: "Poprzedni kierunek",
    nextDirection: "Następny kierunek",
    pages: {
      cars: {
        germany: {
          description: "Transport samochodu do Niemiec z odbiorem z salonu, komisu lub od sprzedawcy. Matcar dobiera lawetę do auta i dostarcza je pod wskazany adres w Niemczech.",
          intro: "Planujesz przewóz samochodu do Niemiec? Odbieramy auta osobowe, sportowe, SUV-y i dostawcze z salonów, komisów oraz od prywatnych sprzedawców. Podaj miejsce odbioru, termin i adres dostawy — sprawdzimy możliwość załadunku i przygotujemy wycenę.",
          faq: [
            { q: "Ile trwa transport samochodu do Niemiec?", a: "Czas zależy od miejsca odbioru i dostawy oraz planowanego terminu. Po podaniu adresów i daty przygotujemy wycenę i propozycję terminu." },
            { q: "Czy odbieracie samochód z salonu w Niemczech?", a: "Tak. Realizujemy transport w obie strony — do Niemiec i z Niemiec. Wystarczy podać adres salonu, godzinę wydania i dane auta." },
            { q: "Do jakich miast dostarczacie auta?", a: "Transportujemy samochody w całych Niemczech, m.in. do Berlina i Monachium. Dokładny adres dostawy podaj w zapytaniu." },
          ],
        },
        france: {
          description: "Przewóz samochodu do Francji z odbiorem w Polsce lub we Francji. Matcar organizuje lawetę lub autotransporter i dostawę pod wskazany adres.",
          intro: "Transport samochodu do Francji planujemy indywidualnie na podstawie trasy, terminu i liczby pojazdów. Obsługujemy auta osobowe, sportowe, SUV-y i dostawcze — w tym odbiory z salonów i od sprzedawców.",
          faq: [
            { q: "Ile trwa transport auta do Francji?", a: "Termin zależy od miejsca odbioru, adresu dostawy i dostępności zestawu. Podaj trasę i planowaną datę, a przygotujemy wycenę z terminem." },
            { q: "Czy przewozicie auta z Francji do Polski?", a: "Tak, organizujemy transport w obie strony. Wskaż miejsce odbioru we Francji i adres dostawy w Polsce." },
            { q: "Czy odbieracie auta z Paryża i Lyonu?", a: "Realizujemy odbiory w całej Francji, m.in. w Paryżu i Lyonie. Podaj dokładny adres i godziny dostępności miejsca odbioru." },
          ],
        },
        spain: {
          description: "Transport samochodu do Hiszpanii z Polski lub z Hiszpanii do Polski. Przy kilku autach podaj modele, liczbę sztuk i adresy dostawy — przygotujemy wycenę.",
          intro: "Przewozimy samochody osobowe, sportowe, SUV-y i dostawcze do Hiszpanii oraz z Hiszpanii. Przy dłuższej trasie szczególnie ważne są termin odbioru, adres dostawy i informacja, czy auto jest sprawne.",
          faq: [
            { q: "Ile trwa transport auta do Hiszpanii?", a: "Czas zależy od punktu odbioru, adresu dostawy i tras zestawu. Po podaniu szczegółów zapytania przedstawimy realny termin." },
            { q: "Czy można przewieźć kilka samochodów do Hiszpanii?", a: "Tak. Wskaż liczbę aut, ich modele i które z nich jadą pod ten sam adres. Na tej podstawie dobierzemy odpowiedni zestaw." },
            { q: "Czy auto musi być sprawne?", a: "Nie zawsze. Opisz stan pojazdu — czy jest uruchamiany, czy koła się obracają i czy można go przetoczyć. Sprawdzimy możliwość załadunku." },
          ],
        },
        italy: {
          description: "Transport samochodu do Włoch z odbiorem z salonu, komisu lub od sprzedawcy. Matcar dobiera lawetę do pojazdu i organizuje dostawę pod wskazany adres.",
          intro: "Planujesz przewóz samochodu do Włoch? Realizujemy transport aut osobowych, sportowych, SUV-ów i dostawczych w obie strony. Podaj trasę, termin i informacje o pojeździe, a przygotujemy wycenę.",
          faq: [
            { q: "Ile trwa transport auta do Włoch?", a: "Czas zależy od miejsca odbioru i dostawy. Po przesłaniu adresów i planowanego terminu ustalimy szczegóły przewozu." },
            { q: "Czy odbieracie auto z Włoch do Polski?", a: "Tak, realizujemy transport z Włoch do Polski. Wystarczy podać adres odbioru, dane pojazdu i planowany termin." },
            { q: "Czy do Włoch można przewieźć auto sportowe z niskim zawieszeniem?", a: "Tak, podaj prześwit i zaznacz, czy zawieszenie jest obniżone. Sprawdzimy, jak bezpiecznie załadować pojazd na lawetę." },
          ],
        },
      },
      motorcycles: {
        germany: {
          description: "Transport motocykla do Niemiec lub z Niemiec. Podaj model, liczbę motocykli i informacje o kufrach oraz szybie — Matcar przygotuje wycenę przewozu.",
          intro: "Przewozimy motocykle do Niemiec i z Niemiec na lawecie. Przy planowaniu miejsca uwzględniamy kufry boczne, wysoką szybę i inne elementy zmieniające gabaryty motocykla.",
          faq: [
            { q: "Ile trwa transport motocykla do Niemiec?", a: "Termin zależy od odległości, miejsca odbioru i dostawy. Podaj trasę i datę, a uzgodnimy szczegóły." },
            { q: "Czy motocykl musi być sprawny?", a: "Nie zawsze. Napisz, czy można go przetoczyć i czy skręca kierownica. Przy uszkodzonym motocyklu dołącz zdjęcia z obu stron." },
            { q: "Czy przewozicie motocykle z Niemiec do Polski?", a: "Tak, obsługujemy przewozy w obu kierunkach. Wskaż miejsce odbioru, adres dostawy i planowany termin." },
          ],
        },
        france: {
          description: "Transport motocykla do Francji z odbiorem w Polsce lub we Francji. Matcar dopasowuje miejsce na lawecie do gabarytów motocykla i jego wyposażenia.",
          intro: "Planujesz przewóz motocykla do Francji? Na lawecie przewozimy pojedyncze motocykle i większe partie. Podaj model, liczbę sztuk oraz informacje o kufrach, szybie i stanie motocykla.",
          faq: [
            { q: "Ile kosztuje transport motocykla do Francji?", a: "Koszt zależy od trasy, terminu i liczby motocykli. Wycena jest indywidualna — przygotujemy ją po podaniu szczegółów." },
            { q: "Czy można przewieźć motocykl z kuframi?", a: "Tak. Podaj szerokość motocykla z zamontowanymi kuframi oraz wysokość z szybą i lusterkami." },
            { q: "Czy odbieracie motocykl z Paryża lub Lyonu?", a: "Realizujemy odbiory w całej Francji, m.in. w Paryżu i Lyonie. Podaj dokładny adres i termin dostępności." },
          ],
        },
        spain: {
          description: "Transport motocykla do Hiszpanii lub z Hiszpanii. Podaj model, liczbę motocykli i informacje o wyposażeniu, a przygotujemy indywidualną wycenę.",
          intro: "Organizujemy przewóz motocykli do Hiszpanii i z Hiszpanii. Przy planowaniu miejsca na lawecie uwzględniamy kufry, szybę oraz informacje o możliwości przetoczenia motocykla.",
          faq: [
            { q: "Ile trwa transport motocykla do Hiszpanii?", a: "Czas zależy od trasy, miejsca odbioru i dostawy. Podaj szczegóły zlecenia, a przedstawimy termin i wycenę." },
            { q: "Czy można przewieźć kilka motocykli w jednym zleceniu?", a: "Tak. Wymień modele, liczbę sztuk i wskaż, czy wszystkie będą gotowe w tym samym miejscu i terminie." },
            { q: "Czy motocykl może być uszkodzony?", a: "Opisz jego stan i dołącz zdjęcia z obu stron. Na tej podstawie ocenimy możliwości załadunku." },
          ],
        },
        italy: {
          description: "Transport motocykla do Włoch z odbiorem w Polsce lub we Włoszech. Matcar organizuje przewóz na lawecie i dostawę pod wskazany adres.",
          intro: "Przewozimy motocykle do Włoch i z Włoch. Podaj markę, model i rocznik, a także informacje o kufrach, szybie i stanie technicznym — sprawdzimy, jak zaplanować załadunek.",
          faq: [
            { q: "Ile trwa transport motocykla do Włoch?", a: "Termin zależy od trasy i terminu odbioru. Po podaniu szczegółów ustalimy harmonogram przewozu." },
            { q: "Czy odbieracie motocykl z Włoch do Polski?", a: "Tak, realizujemy transport w obie strony. Wskaż miejsce odbioru, adres dostawy i planowaną datę." },
            { q: "Czy motocykl musi mieć działający silnik?", a: "Nie zawsze. Napisz, czy można go przetoczyć i czy skręca kierownica. Gdy pojazd jest uszkodzony, dołącz zdjęcia." },
          ],
        },
      },
      yachts: {
        germany: {
          description: "Transport jachtu do Niemiec drogą lądową. Podaj długość, szerokość, wysokość i masę jednostki — sprawdzimy możliwość załadunku i przewozu.",
          intro: "Przewozimy jachty do Niemiec i z Niemiec. Planując transport, uwzględniamy wymiary jednostki, jej masę oraz warunki załadunku w marinie lub w miejscu zimowania.",
          faq: [
            { q: "Czy transportujecie jachty na lawecie do Niemiec?", a: "Tak, organizujemy transport drogowy jachtów. Podaj wymiary, masę i informacje o miejscu odbioru oraz dostawy." },
            { q: "Jak wygląda załadunek jachtu?", a: "Zależy od tego, czy jednostka jest na wodzie, na podporach czy na przyczepie. Napisz, czy marina dysponuje dźwigiem i jakie ma godziny pracy." },
            { q: "Czy jacht może być na przyczepie?", a: "Tak. W takim przypadku podaj wymiary i masę całego zestawu oraz informacje o miejscu odbioru i dostawy." },
          ],
        },
        france: {
          description: "Transport jachtu do Francji lub z Francji. Podaj wymiary, masę i sposób załadunku w marinie — Matcar oceni możliwość przewozu drogowego.",
          intro: "Planujesz przewóz jachtu do Francji? Transport planujemy na podstawie wymiarów w pozycji transportowej, masy jednostki oraz dostępu do miejsca odbioru i dostawy.",
          faq: [
            { q: "Ile kosztuje transport jachtu do Francji?", a: "Koszt zależy od wymiarów i masy jednostki, trasy oraz warunków załadunku. Wycenę przygotujemy po otrzymaniu szczegółów." },
            { q: "Czy odbieracie jachty z marin we Francji?", a: "Tak, odbiór z mariny ustalamy indywidualnie. Podaj, czy jednostka jest na wodzie, na podporach czy na przyczepie." },
            { q: "Jakie wymiary jachtu należy podać?", a: "Podaj długość, szerokość, wysokość i masę. Uwzględnij silnik, platformę kąpielową, maszt i inne wystające elementy." },
          ],
        },
        spain: {
          description: "Transport jachtu do Hiszpanii z marin lub miejsc zimowania. Sprawdź, jakie wymiary i informacje o załadunku przygotować do wyceny.",
          intro: "Organizujemy transport jachtów do Hiszpanii i z Hiszpanii. Przy planowaniu przewozu liczą się wymiary jednostki, masa oraz możliwości załadunku w marinie.",
          faq: [
            { q: "Ile trwa transport jachtu do Hiszpanii?", a: "Czas zależy od miejsca odbioru, dostawy i warunków załadunku. Po podaniu szczegółów przedstawimy propozycję terminu." },
            { q: "Czy marina musi mieć dźwig?", a: "Nie zawsze, ale informacja o dźwigu i godzinach jego pracy pomaga zaplanować odbiór. Opisz również, czy jacht jest na wodzie, na podporach czy na przyczepie." },
            { q: "Czy transportujecie jachty na przyczepie?", a: "Tak. Przy jachcie na przyczepie podaj wymiary i masę całego zestawu." },
          ],
        },
        italy: {
          description: "Transport jachtu do Włoch lub z Włoch. Podaj długość, szerokość, wysokość, masę i informacje o marinie — sprawdzimy możliwość załadunku.",
          intro: "Przewozimy jachty do Włoch i z Włoch, w tym odbiory z marin. Do wyceny potrzebne są wymiary jednostki w pozycji transportowej, masa oraz informacje o miejscu odbioru i dostawy.",
          faq: [
            { q: "Czy odbieracie jachty z marin we Włoszech?", a: "Tak, odbiory z marin ustalamy indywidualnie. Wskaż, czy jednostka jest na wodzie, na podporach czy na przyczepie." },
            { q: "Jakie informacje są potrzebne do wyceny transportu jachtu?", a: "Podaj wymiary, masę, ewentualne wystające elementy oraz dostęp do miejsca odbioru i dostawy." },
            { q: "Czy można przewieźć jacht na przyczepie?", a: "Tak. W takim przypadku podaj wymiary i masę całego zestawu." },
          ],
        },
      },
    },
  },
  legal: {
    label: "Informacje prawne",
    updated: "Ostatnia aktualizacja: 15 grudnia 2026 r.",
    links: {
      privacy: "Polityka prywatności",
      terms: "Regulamin",
      cookies: "Polityka cookies",
      rodo: "RODO",
    },
    pages: {
      privacy: {
        slug: "polityka-prywatnosci",
        title: "Polityka prywatności | Matcar",
        description: "Zasady przetwarzania danych osobowych przez Matcar Transolutions Sp. z o.o. w związku z kontaktem i usługami transportowymi.",
        heading: "Polityka prywatności",
        intro: "Poniżej opisujemy, jakie dane osobowe przetwarzamy, w jakim celu, na jakiej podstawie i jak możesz skorzystać ze swoich praw.",
        sections: [
          {
            title: "Administrator danych",
            paragraphs: [
              `Administratorem danych osobowych jest ${company} z siedzibą w Białymstoku, ul. F. Filipowicza 16/24, 15-327 Białystok, VAT ${contact.vat}.`,
              `W sprawach dotyczących danych osobowych możesz się z nami skontaktować pod adresem ${contact.office} lub telefonicznie: ${contact.phone}.`,
            ],
          },
          {
            title: "Zakres i cele przetwarzania",
            paragraphs: [
              "Przetwarzamy dane przekazane w formularzu kontaktowym, korespondencji e-mailowej i rozmowie telefonicznej: imię i nazwisko, numer telefonu, adres e-mail, miejsca odbioru i dostawy, planowany termin oraz opis ładunku.",
              "Dane wykorzystujemy do przygotowania odpowiedzi i wyceny, organizacji oraz realizacji zlecenia transportowego, obsługi reklamacji i prowadzenia dokumentacji księgowej oraz podatkowej.",
            ],
          },
          {
            title: "Podstawy prawne",
            paragraphs: [
              "Art. 6 ust. 1 lit. b RODO — podjęcie działań przed zawarciem umowy i realizacja umowy transportowej.",
              "Art. 6 ust. 1 lit. c RODO — obowiązki prawne administratora, w tym księgowe i podatkowe.",
              "Art. 6 ust. 1 lit. f RODO — uzasadniony interes administratora polegający na obsłudze korespondencji, zabezpieczeniu roszczeń i prowadzeniu dokumentacji.",
            ],
          },
          {
            title: "Formularz kontaktowy",
            paragraphs: [
              "Formularz na stronie nie zapisuje danych na serwerze. Po kliknięciu „Otwórz e-mail” przygotowuje treść wiadomości w programie pocztowym, a po kliknięciu „Kopiuj zapytanie” kopiuje ją do schowka.",
              "Dane trafiają do administratora dopiero wtedy, gdy samodzielnie wyślesz przygotowaną wiadomość e-mail.",
            ],
          },
          {
            title: "Okres przechowywania",
            paragraphs: [
              "Dane przechowujemy przez czas potrzebny do obsługi zapytania, a w przypadku realizacji usługi przez okres wymagany przepisami prawa, w szczególności podatkowymi, oraz do czasu przedawnienia ewentualnych roszczeń.",
            ],
          },
          {
            title: "Odbiorcy danych",
            paragraphs: [
              "Dane mogą być przekazywane dostawcom usług informatycznych, hostingu i poczty elektronicznej, biuru rachunkowemu oraz innym podmiotom uprawnionym na podstawie przepisów prawa.",
            ],
          },
          {
            title: "Twoje prawa",
            paragraphs: [
              "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, przeniesienia danych, sprzeciwu wobec przetwarzania oraz wycofania zgody, jeżeli przetwarzanie odbywa się na jej podstawie.",
              "Możesz również złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych. Skorzystanie z praw nie wpływa na zgodność z prawem wcześniejszego przetwarzania.",
            ],
          },
          {
            title: "Bezpieczeństwo i zmiany",
            paragraphs: [
              "Stosujemy środki techniczne i organizacyjne odpowiednie do ryzyka, aby chronić dane przed nieuprawnionym dostępem, utratą lub zmianą.",
              "Polityka może być aktualizowana, gdy zmienią się przepisy lub sposób działania serwisu. Aktualna wersja jest zawsze publikowana na tej stronie.",
            ],
          },
        ],
      },
      terms: {
        slug: "regulamin",
        title: "Regulamin serwisu | Matcar",
        description: "Regulamin korzystania z serwisu matcar.eu oraz zasady składania zapytań o usługi transportowe Matcar.",
        heading: "Regulamin",
        intro: "Regulamin określa zasady korzystania z serwisu internetowego matcar.eu i kierowania zapytań o usługi transportowe.",
        sections: [
          {
            title: "Postanowienia ogólne",
            paragraphs: [
              `Serwis internetowy matcar.eu jest prowadzony przez ${company} z siedzibą w Białymstoku, ul. F. Filipowicza 16/24, 15-327 Białystok, VAT ${contact.vat}.`,
              "Korzystanie z serwisu oznacza akceptację niniejszego regulaminu.",
            ],
          },
          {
            title: "Zakres serwisu",
            paragraphs: [
              "Serwis prezentuje informacje o usługach transportowych, w tym o transporcie samochodów, motocykli i jachtów. Informacje zamieszczone na stronie mają charakter informacyjny i nie stanowią oferty w rozumieniu Kodeksu cywilnego.",
            ],
          },
          {
            title: "Zapytania i wycena",
            paragraphs: [
              "Zapytanie można skierować za pomocą formularza kontaktowego, e-maila lub telefonicznie. Wysłanie formularza nie oznacza zawarcia umowy ani złożenia zamówienia.",
              "Zakres, termin i warunki przewozu są ustalane indywidualnie po otrzymaniu szczegółów zapytania.",
            ],
          },
          {
            title: "Zasady korzystania",
            paragraphs: [
              "Użytkownik zobowiązuje się do korzystania z serwisu zgodnie z prawem i w sposób nienaruszający jego działania. Zabronione jest podejmowanie prób ingerencji w serwis oraz kopiowanie treści bez zgody administratora.",
            ],
          },
          {
            title: "Odpowiedzialność",
            paragraphs: [
              "Dokładamy starań, aby informacje w serwisie były aktualne i poprawne, ale nie gwarantujemy nieprzerwanej dostępności serwisu. Nie wyłączamy odpowiedzialności, której nie można wyłączyć na podstawie przepisów prawa, w tym wobec konsumentów.",
            ],
          },
          {
            title: "Reklamacje i kontakt",
            paragraphs: [
              `Reklamacje i uwagi można kierować na adres ${contact.office} lub telefonicznie: ${contact.phone}.`,
              "Reklamacje rozpatrujemy niezwłocznie, nie później niż w terminie 14 dni od ich otrzymania.",
            ],
          },
          {
            title: "Zmiany regulaminu i prawo właściwe",
            paragraphs: [
              "Regulamin może być aktualizowany. Nowa wersja obowiązuje od dnia publikacji w serwisie.",
              "W sprawach nieuregulowanych regulaminem stosuje się prawo polskie.",
            ],
          },
        ],
      },
      cookies: {
        slug: "cookies",
        title: "Polityka cookies | Matcar",
        description: "Informacje o plikach cookies i podobnych technologiach używanych w serwisie matcar.eu.",
        heading: "Polityka cookies",
        intro: "Wyjaśniamy, czym są pliki cookies, jakich technologii używa nasz serwis i jak możesz zarządzać nimi w przeglądarce.",
        sections: [
          {
            title: "Czym są pliki cookies",
            paragraphs: [
              "Pliki cookies to niewielkie pliki tekstowe zapisywane w przeglądarce podczas korzystania ze strony. Mogą służyć do zapewnienia poprawnego działania serwisu, zapamiętania ustawień lub analizy ruchu.",
            ],
          },
          {
            title: "Jakich plików cookies używamy",
            paragraphs: [
              "Na dzień publikacji serwis nie korzysta z plików cookies analitycznych, reklamowych ani z narzędzi takich jak Google Analytics lub Microsoft Clarity.",
              "Mogą być stosowane niezbędne pliki techniczne związane z działaniem strony i zapamiętaniem ustawień przeglądarki.",
            ],
          },
          {
            title: "Zarządzanie cookies",
            paragraphs: [
              "Większość przeglądarek pozwala zarządzać plikami cookies w ustawieniach prywatności. Możesz je zablokować lub usunąć, choć w niektórych przypadkach może to wpłynąć na działanie strony.",
            ],
          },
          {
            title: "Zmiany polityki",
            paragraphs: [
              "Polityka cookies może być aktualizowana, gdy zmienią się przepisy lub zakres wykorzystywanych technologii. Aktualna wersja jest publikowana na tej stronie.",
            ],
          },
        ],
      },
      rodo: {
        slug: "rodo",
        title: "RODO | Matcar",
        description: "Skrócona informacja o przetwarzaniu danych osobowych i prawach osób, których dane dotyczą.",
        heading: "RODO",
        intro: "Poniżej znajdziesz najważniejsze informacje o przetwarzaniu danych osobowych. Pełny opis znajduje się w Polityce prywatności.",
        sections: [
          {
            title: "Administrator",
            paragraphs: [
              `Administratorem danych osobowych jest ${company} z siedzibą w Białymstoku, ul. F. Filipowicza 16/24, 15-327 Białystok, VAT ${contact.vat}.`,
              `Kontakt w sprawie danych osobowych: ${contact.office}, tel. ${contact.phone}.`,
            ],
          },
          {
            title: "Cele i podstawy przetwarzania",
            paragraphs: [
              "Dane przetwarzamy w celu obsługi zapytań i przygotowania wyceny, realizacji umowy transportowej, wypełnienia obowiązków księgowych i podatkowych oraz obsługi korespondencji.",
              "Podstawami prawnymi są odpowiednio art. 6 ust. 1 lit. b, c i f RODO.",
            ],
          },
          {
            title: "Twoje prawa",
            paragraphs: [
              "Masz prawo dostępu do danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz wycofania zgody, jeżeli przetwarzanie odbywa się na jej podstawie.",
              "Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.",
            ],
          },
          {
            title: "Więcej informacji",
            paragraphs: [
              "Szczegółowy opis zakresu danych, okresów przechowywania i odbiorców danych znajduje się w Polityce prywatności.",
            ],
          },
        ],
      },
    },
  },
  trust: {
    label: "Zaufanie",
    title: "Liczby, które",
    accent: "mówią same za siebie.",
    stats: [
      { value: 10, suffix: "+", label: "Lat doświadczenia" },
      { value: 15000, suffix: "+", label: "Przewiezionych pojazdów" },
      { value: 27, suffix: "", label: "Obsługiwanych krajów" },
      { value: 2, suffix: "\u00A0mln+", label: "Przejechanych kilometrów" },
    ],
    partnersLabel: "Nasi partnerzy",
    partners: [
      { src: "west-auto-hub.webp", alt: "West Auto Hub" },
      { src: "ankaja.webp", alt: "Ankaja" },
      { src: "adampol.webp", alt: "ADAMPOL S.A." },
      { src: "rosso-logo.webp", alt: "Rosso" },
    ],
  },
  process: {
    label: "Jak działamy?",
    title: "Od zapytania",
    accent: "do dostawy.",
    steps: [
      {
        title: "Zapytanie",
        text: "Zadzwoń lub wyślij formularz. Podaj trasę, planowany termin i krótko opisz ładunek — markę, model, liczbę pojazdów lub wymiary jednostki.",
      },
      {
        title: "Wycena",
        text: "Sprawdzimy możliwość załadunku i dobierzemy zestaw do wielkości oraz liczby pojazdów. Ustalamy szczegóły, termin i koszt przewozu.",
      },
      {
        title: "Odbiór",
        text: "Ustalamy miejsce i godzinę odbioru, sprawdzamy stan pojazdu i bezpiecznie mocujemy go na lawecie lub autotransporterze.",
      },
      {
        title: "Dostawa",
        text: "Pojazd trafia pod wskazany adres w uzgodnionym terminie. Potwierdzamy przekazanie i zamykamy zlecenie.",
      },
    ],
  },
  offerTitle: "Co przewozimy?",
  servicesLabel: "Usługi transportowe",
  related: "Pozostałe usługi",
  breadcrumb: "Ścieżka nawigacji",
  guide: "Przed wyceną",
  transport: "Transport",
  nextService: "Następna usługa",
  previousService: "Poprzednia usługa",
  serviceType: "Rodzaj transportu",
  photoLink: "Przejdź do galerii",
  services: {
    cars: {
      slug: "transport-samochodow",
      name: "Transport samochodów",
      accent: "samochodów",
      short: "Samochody",
      hint: "Marka, model, liczba aut i stan pojazdu",
      callouts: [
        { label: "Nadwozie", text: "Podaj wersję nadwozia. Dla auta dostawczego dopisz długość i wysokość." },
        { label: "Prześwit", text: "Przy obniżonym zawieszeniu podaj prześwit w najniższym punkcie auta." },
        { label: "Koła", text: "Zaznacz, czy samochód można przetoczyć i czy obracają się wszystkie koła." },
      ],
      title: "Transport samochodów na lawecie w Europie | Matcar",
      description: "Zleć Matcar przewóz jednego samochodu lub całej partii aut na terenie UE. Sprawdź, co podać do wyceny transportu z salonu lub od prywatnego sprzedawcy.",
      text: "Przewozimy auta osobowe, sportowe, SUV-y i samochody dostawcze. Dobieramy lawetę lub autotransporter do liczby i wymiarów pojazdów.",
      heading: "Jak zaplanować przewóz auta?",
      sections: [
        {
          title: "Odbiór z salonu lub od sprzedawcy",
          text: "Podaj miejscowość, kraj i termin, od którego sprzedawca może wydać samochód. Jeśli odbiór jest możliwy tylko w konkretnych godzinach, dopisz je do zapytania. Przy odbiorze z dużego placu przyda się też informacja o bramie wjazdowej.",
        },
        {
          title: "Niski prześwit lub niesprawne auto",
          text: "Przy aucie sportowym podaj prześwit i zaznacz, czy samochód ma obniżone zawieszenie. Jeśli auto nie uruchamia się lub ma uszkodzone koła, opisz jego stan. Sprawdzimy, czy możliwy jest załadunek w miejscu odbioru.",
        },
        {
          title: "Kilka samochodów w jednym zleceniu",
          text: "Wymień modele i liczbę sztuk każdego z nich. Wskaż, które auta jadą pod ten sam adres. Przy samochodach dostawczych podaj również wersję nadwozia, długość i wysokość. To pozwoli nam ocenić, ile pojazdów zmieści się na zestawie.",
        },
      ],
    },
    motorcycles: {
      slug: "transport-motocykli",
      name: "Transport motocykli",
      accent: "motocykli",
      short: "Motocykle",
      hint: "Model, liczba motocykli, kufry i dodatkowe wyposażenie",
      callouts: [
        { label: "Kufry", text: "Podaj szerokość motocykla z zamontowanymi kuframi bocznymi." },
        { label: "Szyba", text: "Podaj wysokość motocykla wraz z szybą i lusterkami." },
        { label: "Koła", text: "Napisz, czy motocykl można przetoczyć i czy kierownica swobodnie skręca." },
      ],
      title: "Transport motocykli w Polsce i Unii Europejskiej | Matcar",
      description: "Planujesz przewóz motocykla z zagranicy? Podaj model, trasę i termin. Zobacz, jak opisać dodatkowe wyposażenie i przygotować zapytanie do Matcar.",
      text: "Organizujemy przewóz motocykli na terenie Unii Europejskiej. Przy planowaniu miejsca na lawecie uwzględniamy również kufry i dodatkowe wyposażenie.",
      heading: "Co podać do wyceny motocykla?",
      sections: [
        {
          title: "Model i wyposażenie",
          text: "Podaj markę, model i rocznik motocykla. Jeśli masz zamontowane kufry boczne, wysoką szybę lub inne akcesoria zmieniające gabaryty, dopisz szerokość i wysokość motocykla w takiej postaci, w jakiej mamy go odebrać.",
        },
        {
          title: "Stan motocykla przy odbiorze",
          text: "Napisz, czy motocykl można swobodnie przetoczyć i czy skręca kierownica. Gdy pojazd jest po uszkodzeniu, dołącz do wiadomości zdjęcia z obu stron. Pomoże nam to ocenić możliwości załadunku.",
        },
        {
          title: "Miejsce i czas przekazania",
          text: "Wskaż miasto i kraj odbioru oraz dostawy. Jeśli motocykl stoi w garażu podziemnym lub na zamkniętym osiedlu, opisz dojazd. Przy przewozie kilku motocykli zaznacz, czy wszystkie będą gotowe w tym samym miejscu i terminie.",
        },
      ],
    },
    yachts: {
      slug: "transport-jachtow",
      name: "Transport jachtów",
      accent: "jachtów",
      short: "Jachty",
      hint: "Wymiary, masa jednostki i sposób załadunku w marinie",
      callouts: [
        { label: "Rufa", text: "Przy pomiarze długości uwzględnij silnik zaburtowy i platformę kąpielową." },
        { label: "Wysokość", text: "Uwzględnij najwyższy element jachtu w pozycji transportowej." },
        { label: "Kadłub", text: "Podaj maksymalną szerokość kadłuba oraz masę jednostki z wyposażeniem." },
      ],
      title: "Transport jachtów drogą lądową w Europie | Matcar",
      description: "Zapytaj o przewóz jachtu między marinami lub do miejsca zimowania. Sprawdź, jakie wymiary, zdjęcia i informacje o dostępie do nabrzeża przesłać do Matcar.",
      text: "Planujesz przewóz jachtu do mariny lub na zimowanie? Na podstawie wymiarów jednostki i warunków na miejscu sprawdzimy możliwość transportu drogowego.",
      heading: "Jak opisać jacht i trasę?",
      sections: [
        {
          title: "Wymiary w pozycji transportowej",
          text: "Podaj długość, szerokość, wysokość i masę jachtu. Zaznacz, czy wymiary uwzględniają wystające elementy, takie jak silnik lub maszt. Jeśli jacht stoi na przyczepie, podaj też wymiary i masę całego zestawu.",
        },
        {
          title: "Załadunek w marinie",
          text: "Napisz, czy jacht znajduje się na wodzie, na podporach czy na przyczepie. Jeśli marina dysponuje dźwigiem, podaj dostępne godziny pracy i możliwy termin podjęcia jednostki. Te same informacje przydadzą się dla miejsca dostawy.",
        },
        {
          title: "Zdjęcia i dostęp do miejsca odbioru",
          text: "Do e-maila dołącz zdjęcie jachtu z boku i od rufy. Wskaż obie lokalizacje oraz ewentualne ograniczenia dojazdu, na przykład wąską bramę. W przypadku innego nietypowego ładunku prześlij jego wymiary, masę i zdjęcia do indywidualnej oceny.",
        },
      ],
    },
  },
  gallery: {
    title: "Na trasie",
    accent: "z Matcar.",
    previous: "Poprzednie zdjęcie",
    next: "Następne zdjęcie",
    more: "Zobacz wszystkie",
    enlarge: "Powiększ zdjęcie",
    allTitle: "Wszystkie realizacje",
    allNote: "Kliknij zdjęcie, aby zobaczyć je w pełnym rozmiarze.",
    back: "Wróć do listy zdjęć",
    photos: galleryPhotos,
  },
  contact: {
    title: "Dokąd",
    accent: "jedziemy?",
    form: "Zapytanie o wycenę",
    swap: "Zamień miejsca odbioru i dostawy",
    description: "Zadzwoń lub przygotuj zapytanie o wycenę. Podaj trasę, planowany termin i opisz, co chcesz przewieźć.",
    from: "Miejsce odbioru",
    to: "Miejsce dostawy",
    city: "Miasto, kraj",
    date: "Termin odbioru",
    load: "Ładunek",
    details: "Marka, model, liczba pojazdów lub wymiary ładunku",
    name: "Imię i nazwisko",
    phone: "Telefon",
    send: "Otwórz e-mail",
    copy: "Kopiuj zapytanie",
    copied: "Skopiowano",
    subject: "Zapytanie o transport",
    note: "Otworzymy wiadomość w Twojej aplikacji pocztowej. Sprawdź ją i wyślij lub skopiuj treść do własnego e-maila.",
    accounts: "Księgowość",
  },
};

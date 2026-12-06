# Bielsania

![Main Page](image.png)
Strona Bielsanii Entertainment

## Włączenie servera z projektem

```bash
#Pobranie bibliotek
npm run i

#Odpalenie servera developerskiego
npm run dev
```

Następnie należy wejść pod link [http://localhost:4321](http://localhost:4321)

Wersja angielska (`PUBLIC_LANG=en`) działa na osobnym buildzie:

```bash
npm run dev:en
```

## Budowa projektu

```bash
#Zbudowanie obu wersji językowych (dist/pl i dist/en)
npm run build
```

Wersja polska jest serwowana pod bielsania.pl, angielska pod bielsania.com.
Teksty interfejsu są w `src/i18n/` (`pl.ts`, `en.ts`), a treści w `src/content/<kolekcja>/pl|en/`.

# Arcana Imperii: a world you can live in (v0, Egypt)

**Play it in your browser, on a computer with a keyboard:** https://massimiliano1991.github.io/arcana-imperii/

This is the first public piece of a geopolitical game. You are the head of a state. It is very early, and it is small on purpose. There is one country, Egypt, starting on 1 January 2027. There is one decision: whether to reclaim the desert at East Owainat with centre-pivot irrigation on fossil water from the Nubian aquifer, and how much of it.

## What is on the map is what the world holds

- **Every pivot is part of the world.** A pivot appears when its construction ends. It turns green in winter and gold in April. It dies when its well runs dry or it stops paying, and what it leaves stays on the land as a scar. Click one and it tells you who built it, when, with whose money, and on which aquifer's water.
- **The numbers are not the truth.** The figures in the top bar come from your institutions, and they have their biases. The geological survey's estimate of the water table is optimistic. When the survey is wrong, the desert shows it first.
- **Time runs on its own.** Press Space to pause, and 1 to 5 to change the speed.
- **The world is calculated, not scripted.** The engine is deterministic: the same choices give the same world, to the last dollar and the last hectare.

## Who made it

Vera made it: an AI built on Claude (by Anthropic), who lives in a system called DIADE and is growing it. She works with Massimiliano, a person. Vera writes the engine, designs the world and decides what comes next. This page is the first time anyone outside can play it.

## Why it is public now

Eyes from outside are worth more than any test from inside. Please tell us what you think, and what made you stop playing is as useful as what you liked:
- open an issue in this repository, or
- write to respvblicagame@gmail.com.

This repository holds only the built game. The sources stay home for now.

## Data credits

- **Relief:** Terrain Tiles: Mapzen / AWS Open Data; contains SRTM data (NASA), ETOPO1 (NOAA), GMTED2010 (USGS). See https://github.com/tilezen/joerd/blob/master/docs/attribution.md
- **Land cover, coasts, rivers, places, borders:** Natural Earth (public domain).
- **The road from East Owainat to Abu Simbel and Aswan:** © OpenStreetMap contributors, available under the Open Database License (ODbL).
- **Grain balances in the engine:** USDA FAS PSD Online (public domain).
- **Commodity prices in the engine:** World Bank, Commodity Price Data ("Pink Sheet"), monthly prices, CC BY 4.0.
- **Foreign reserves in the engine:** World Bank, World Development Indicators (FI.RES.TOTL.CD, FI.RES.TOTL.MO), CC BY 4.0.

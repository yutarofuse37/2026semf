<template>
  <svg class="transport-example" viewBox="0 0 320 78" role="img"
    aria-label="第1列では頂点1から2を経て3まで，第2列では頂点2から3まで，各辺を右向きに2分の1ずつ流す">
    <g class="underlying-path">
      <path d="M 23 40 H 297" />
    </g>
    <g class="first route">
      <text x="88" y="14">第1列　1/2</text>
      <path d="M 32 32 L 44 22 H 137 L 150 32 m -2 -7 2 7 -7 -1" />
      <path d="M 170 32 L 183 22 H 275 L 287 32 m -2 -7 2 7 -7 -1" />
    </g>
    <g class="second route">
      <path d="M 170 48 L 183 58 H 275 L 287 48 m -7 1 7 -1 -2 7" />
      <text x="228" y="75">第2列　1/2</text>
    </g>
    <g class="vertices">
      <circle cx="23" cy="40" r="11.5" />
      <circle cx="160" cy="40" r="11.5" />
      <circle cx="297" cy="40" r="11.5" />
      <text x="23" y="45">v₁</text>
      <text x="160" y="45">v₂</text>
      <text x="297" y="45">v₃</text>
    </g>
  </svg>
</template>

<style scoped>
.transport-example { display:block; width:100%; height:auto; }
.transport-example text { fill:currentColor; text-anchor:middle; }
.underlying-path path { fill:none; stroke:#aabaca; stroke-width:2; }
.route text { font:600 14px sans-serif; }
.route path { fill:none; stroke:currentColor; stroke-width:2.7; stroke-linejoin:round; stroke-linecap:round; }
.first { color:#265997; }
.second { color:#99501c; }
.vertices { color:#253952; }
.vertices circle { fill:white; stroke:currentColor; stroke-width:1.6; }
.vertices text { font:italic 17px Georgia, 'Times New Roman', serif; }
</style>

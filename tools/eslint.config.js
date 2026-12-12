import globals from "globals";
export default [{ files:["game.js"], languageOptions:{ ecmaVersion:2022, sourceType:"module", globals:{...globals.browser} },
 rules:{ "no-undef":"error", "no-unused-vars":["warn",{args:"none",varsIgnorePattern:"^_"}], "no-dupe-keys":"error", "no-unreachable":"error", "no-redeclare":"error", "no-self-assign":"error", "no-constant-condition":"warn", "no-fallthrough":"warn", "use-isnan":"error", "no-cond-assign":"warn" } }];

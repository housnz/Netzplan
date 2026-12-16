// Netzplan: Übungen und Vorlagen.
// Koordinaten der Skizzen in Metern: Feld 9 x 18, Netz bei y = 9.
// Eigenes Team unten (y 9 bis 18, Grundlinie y = 18), Gegner oben. x = 0 ist links (Position 4 des eigenen Teams).
// Elemente: ["p",x,y,"Label"] Spieler, ["a",art,x1,y1,x2,y2,bogen] Pfeil, ["z",x,y,b,h,"Text"] Zone,
// ["k",x,y] Hütchen, ["t",x,y,"Text"] Beschriftung, ["l",x1,y1,x2,y2] Trennlinie.
// Pfeilarten: auf (Aufschlag), pass (Annahme/Abwehr), zsp (Zuspiel), ang (Angriff), lauf (Laufweg), wurf (Zuwurf Trainer).

const PHASEN = {
  hk:     { name: "Herz-Kreislauf",       gruppe: "Erwärmung", ord: 1 },
  mobi:   { name: "Mobilisation / Stabilisation", gruppe: "Erwärmung", ord: 2 },
  spez:   { name: "Spezielle Erwärmung",  gruppe: "Erwärmung", ord: 3 },
  vorb:   { name: "Vorbereitende Übung",  gruppe: "Hauptteil", ord: 4 },
  schwer: { name: "Schwerpunkt",          gruppe: "Hauptteil", ord: 5 },
  spiel:  { name: "Spielform",            gruppe: "Hauptteil", ord: 6 },
  cool:   { name: "Abschluss / Cooldown", gruppe: "Finish",    ord: 7 }
};

const THEMEN = {
  annahme: "Annahme", aufschlag: "Aufschlag", zuspiel: "Zuspiel", angriff: "Angriff",
  block: "Block", abwehr: "Abwehr", sideout: "Sideout", konter: "Konter",
  schwierig: "Schwierige Bälle", rotation: "Rotation", eigenfehler: "Eigenfehler",
  athletik: "Athletik", koerper: "Schulter und Rumpf", kopf: "Kopf", spass: "Spass"
};

const UEBUNGEN = [
// ---------------- HERZ-KREISLAUF ----------------
{
  id: "schattenduell", t: "Schattenduell am Netz", p: "hk", int: 1, min: [5, 8], sp: [4, 20], n: 1,
  th: ["athletik", "block", "spass"],
  kurz: "Zu zweit über das Netz: einer führt Schritte vor, der andere spiegelt.",
  ziel: "Puls hochbringen, Beinarbeit am Netz wecken, Reaktion schärfen.",
  ablauf: [
    "Paare stehen sich am Netz gegenüber, je ein Spieler pro Seite.",
    "Der Führende bewegt sich seitlich am Netz (Sidestep, Kreuzschritt), der Partner spiegelt so genau wie möglich.",
    "Auf ein Zeichen des Führenden springen beide zum Block, zuerst mit halber Höhe.",
    "45 s Belastung, 15 s Pause. Nach 3 Runden wechselt die Führung.",
    "Letzte Runde: Der Führende darf auch rückwärts zur 3-m-Linie laufen, der Partner folgt."
  ],
  punkte: [
    "Kleine, schnelle Schritte, Hüfte tief.",
    "Hände auf Schulterhöhe vor dem Körper, bereit für den Block.",
    "Sprünge locker, erst ab Runde 3 höher."
  ],
  fehler: [
    ["Schon in Runde 1 maximal springen.", "Erst warm werden: halbe Sprünge, dann steigern."],
    ["Kreuzen der Füsse beim Sidestep.", "Füsse parallel halten, nur beim Kreuzschritt bewusst kreuzen."]
  ],
  leichter: "Nur seitwärts, ohne Sprünge.",
  schwerer: "Führender zeigt mit der Hand eine Richtung an, der Partner reagiert auf das Zeichen statt auf die Bewegung.",
  material: "Keines.",
  coach: "Tempo langsam steigern, nach 3 Runden Führung wechseln.",
  sk: { v: [6, 13], el: [
    ["p", 1.5, 8.4, "X"], ["p", 1.5, 9.6, "X"], ["p", 4.5, 8.4, "X"], ["p", 4.5, 9.6, "X"], ["p", 7.5, 8.4, "X"], ["p", 7.5, 9.6, "X"],
    ["a", "lauf", 1.6, 10.4, 3.2, 10.4], ["a", "lauf", 4.6, 10.4, 6.2, 10.4], ["a", "lauf", 7.4, 10.4, 5.8, 10.4],
    ["t", 4.5, 12.2, "Partner spiegelt den Führenden"]
  ]}
},
{
  id: "ballklau-fangis", t: "Zuspiel-Fangis", p: "hk", int: 1, min: [5, 8], sp: [6, 20], n: 0,
  th: ["spass", "zuspiel", "athletik"],
  kurz: "Fangis im Feld. Wer einen Ball in den Händen hat, ist sicher. Der Ball wird nur mit oberem Zuspiel weitergegeben.",
  ziel: "Puls hoch, Ballgefühl im oberen Zuspiel, Blick nach oben und zu den Mitspielern.",
  ablauf: [
    "Spielfeld: ein ganzes Volleyballfeld. 2 Fänger mit Leibchen.",
    "3 bis 4 Bälle sind im Spiel. Wer einen Ball fängt, ist sicher, darf ihn aber höchstens 3 Sekunden halten.",
    "Der Ball wird nur mit oberem Zuspiel an einen Mitspieler weitergegeben, nie geworfen.",
    "Wer gefangen wird, wird Fänger. Alle 90 Sekunden neue Fänger bestimmen."
  ],
  punkte: [
    "Kopf hoch, Mitspieler in Not früh anspielen.",
    "Zuspiel sauber über der Stirn, Ball hoch spielen.",
    "Ständig in Bewegung bleiben, nicht nur rennen, wenn ein Fänger kommt."
  ],
  fehler: [
    ["Ball wird geworfen statt gespielt.", "Ball gilt dann nicht als Schutz, Spieler ist sofort frei zum Fangen."],
    ["Alle stehen am Rand.", "Feld verkleinern, zum Beispiel nur bis zur 3-m-Linie."]
  ],
  leichter: "Ball darf gefangen und kurz gehalten werden, Weitergabe mit Wurf.",
  schwerer: "Nur Baggerpass erlaubt, oder Fänger dürfen Bälle abfangen.",
  material: "3 bis 4 Bälle, 2 Leibchen.",
  coach: "Alle 90 s neue Fänger. Feld verkleinern, wenn es zu leicht ist.",
  sk: { v: [-1, 19], el: [
    ["p", 2, 3, "F"], ["p", 6.5, 13, "F"],
    ["p", 1.5, 7, "X"], ["p", 5, 4.5, "X"], ["p", 7.5, 2, "X"], ["p", 3.5, 11, "X"], ["p", 7.8, 10.5, "X"], ["p", 2, 15.5, "X"], ["p", 5, 16.5, "X"], ["p", 8, 16, "X"],
    ["a", "zsp", 3.6, 10.6, 7.5, 10.4, 1.4], ["a", "zsp", 5, 16.2, 2.3, 15.6, 0.9],
    ["a", "lauf", 2.2, 3.4, 4.6, 4.4], ["a", "lauf", 6.4, 13.4, 4, 11.4]
  ]}
},
// ---------------- MOBILISATION / STABILISATION ----------------
{
  id: "zirkel-schulter-rumpf", t: "Zirkel Schulter und Rumpf", p: "mobi", int: 1, min: [8, 10], sp: [2, 20], n: 0,
  th: ["koerper", "athletik"],
  kurz: "6 Stationen à 45 s, 15 s Wechsel. Schulter stabil, Rumpf fest.",
  ziel: "Schulter und Rumpf für Aufschlag und Angriff vorbereiten.",
  ablauf: [
    "Je 1 bis 3 Spieler pro Station. 45 s arbeiten, 15 s zur nächsten Station wechseln.",
    "Bei Übungen pro Seite nach der Hälfte der Zeit die Seite wechseln.",
    "Ruhig und sauber arbeiten. Es geht um Kontrolle, nicht um Erschöpfung."
  ],
  st: [
    ["Aussenrotation mit Band", "45 s, Seite nach 20 s wechseln", "Ellbogen am Körper, 90 Grad gebeugt. Langsam zurück."],
    ["Y-T-W in Bauchlage", "je 5 Wiederholungen", "Daumen nach oben, Schulterblätter nach hinten unten ziehen."],
    ["Seitstütz mit Armheben", "je Seite 20 s", "Körper in einer Linie, Becken nicht absinken lassen."],
    ["Unterarmstütz mit Schulter-Tippen", "45 s", "Becken ruhig halten, Füsse etwas breiter."],
    ["Ausfallschritt mit Rotation", "45 s abwechselnd", "Oberkörper über das vordere Bein drehen, Knie stabil über dem Fuss."],
    ["Copenhagen Plank kurz", "je Seite 20 s", "Oberes Knie auf Bank oder Partnerhand, Hüfte hoch."]
  ],
  punkte: [
    "Qualität vor Tempo.",
    "Schulterblätter nach hinten unten, Nacken lang.",
    "Weiter atmen, nicht pressen."
  ],
  fehler: [
    ["Hohlkreuz im Stütz.", "Bauch anspannen, Becken leicht kippen, Gesäss fest."],
    ["Band wird mit Schwung gezogen.", "Leichteres Band nehmen, 2 s hin, 2 s zurück."]
  ],
  leichter: "Seitstütz und Copenhagen auf den Knien.",
  schwerer: "60 s pro Station oder stärkeres Band.",
  material: "Minibänder oder Theraband, Matten, eine Bank.",
  coach: "Aussenrotation sauber und langsam, nicht schwingen."
},
{
  id: "mobi-flow", t: "Mobi-Flow Hüfte und Wirbelsäule", p: "mobi", int: 1, min: [8, 10], sp: [2, 20], n: 0,
  th: ["koerper", "athletik"],
  kurz: "Alle zusammen im Kreis: 7 Bewegungen für Hüfte, Brustwirbelsäule und Sprunggelenk.",
  ziel: "Beweglich werden für tiefe Abwehr, Anlauf und Absprung.",
  ablauf: [
    "Alle stehen im Kreis, ein Spieler zählt vor.",
    "Die 7 Übungen nacheinander ohne Pause, ruhiges Tempo.",
    "Am Schluss 3 lockere Strecksprünge."
  ],
  st: [
    ["Weltbeste Dehnung", "5 pro Seite", "Ausfallschritt, Ellbogen zum Boden, dann Arm zur Decke aufdrehen."],
    ["90/90 Hüftwechsel", "10 Wechsel", "Im Sitz beide Knie 90 Grad, Knie von Seite zu Seite drehen."],
    ["Katze und Kuh", "10", "Im Vierfüssler Rücken rund, dann lang. Langsam."],
    ["Brustwirbelsäule drehen", "8 pro Seite", "Vierfüssler, Hand an den Hinterkopf, Ellbogen zur Decke."],
    ["Seitlicher Ausfallschritt", "6 pro Seite", "Ferse am Boden, Gesäss nach hinten, Brust aufrecht."],
    ["Inchworm mit Liegestütz", "5", "Mit den Händen nach vorne laufen, 1 Liegestütz, zurück."],
    ["Kniebeuge mit Armen über Kopf", "8, unten 3 s halten", "Knie zeigen in Richtung Zehen, Arme neben den Ohren."]
  ],
  punkte: [
    "Bewegungen gross und kontrolliert.",
    "Kein Wippen am Endpunkt.",
    "Atmen und ruhig bleiben."
  ],
  fehler: [
    ["Zu schnell, nur abhaken.", "Vorzähler gibt das Tempo vor, langsam zählen."]
  ],
  leichter: "Weniger Wiederholungen, Inchworm ohne Liegestütz.",
  schwerer: "Am Schluss 5 Sprungkniebeugen locker anhängen.",
  material: "Matten oder Hallenboden.",
  coach: "Einer zählt vor, ruhiges Tempo."
},
// ---------------- SPEZIELLE ERWÄRMUNG ----------------
{
  id: "einspielen-dreier", t: "Einspielen zu dritt", p: "spez", int: 2, min: [10, 12], sp: [6, 15], n: 1,
  th: ["annahme", "zuspiel", "angriff"],
  kurz: "Pass, Zuspiel, kontrollierter Angriff. Alle 2 Minuten Rollen tauschen.",
  ziel: "Alle Grundtechniken in Spielreihenfolge aufwärmen, Angriff langsam steigern.",
  ablauf: [
    "Dreiergruppen: Spieler 1 auf der anderen Netzseite, Spieler 2 im Feld, Spieler 3 als Zuspieler am Netz.",
    "1 spielt den Ball zu 2. 2 passt zu 3.",
    "3 stellt hoch auf Position 4. 2 läuft an und greift kontrolliert auf 1 an.",
    "1 wehrt ab oder fängt und beginnt neu.",
    "Alle 2 Minuten Rollen tauschen. Angriff anfangs mit halber Kraft, die letzte Runde voll."
  ],
  punkte: [
    "Zuspiel hoch und etwa 1 m vom Netz.",
    "Vollständiger Anlauf, auch bei halber Kraft.",
    "Angriff anfangs auf den Partner, nicht ins Leere."
  ],
  fehler: [
    ["Angreifer schlägt sofort voll.", "Erste 2 Runden bewusst mit halber Kraft, Schulter braucht Zeit."]
  ],
  leichter: "Ball von 1 wird geworfen, Angriff aus dem Stand.",
  schwerer: "1 schlägt auf statt zuzuspielen, Angriff auf Ziel (Hütchen) in Zone 1 oder 5.",
  material: "1 Ball pro Gruppe.",
  coach: "Zum Schluss 3 Angriffe mit vollem Anlauf und voller Kraft.",
  sk: { v: [2, 17], el: [
    ["p", 4.5, 4, "1"], ["p", 4.5, 14, "2"], ["p", 5.5, 9.8, "3"],
    ["a", "wurf", 4.5, 4.5, 4.4, 13.4, -1.6], ["a", "pass", 4.4, 13.5, 5.4, 10.3, -0.8],
    ["a", "lauf", 4, 14, 2.2, 11.2, 0.6], ["a", "zsp", 5.3, 9.9, 2, 10, 1.4], ["a", "ang", 2, 10.3, 4.2, 4.6]
  ]}
},
{
  id: "pepper", t: "Pepper zu zweit", p: "spez", int: 1, min: [8, 10], sp: [2, 20], n: 0,
  th: ["abwehr", "zuspiel", "angriff"],
  kurz: "Zu zweit ohne Netz: Abwehr, Zuspiel, Schlag, immer im Wechsel.",
  ziel: "Abwehr und Ballkontrolle aufwärmen, viele Ballkontakte.",
  ablauf: [
    "Paare stehen 5 bis 6 m auseinander.",
    "Spieler 1 schlägt kontrolliert aus dem Stand auf Spieler 2.",
    "2 wehrt hoch vor sich ab, spielt sich selbst oder 1 zu und schlägt dann selbst zurück.",
    "Folge pro Spieler: Abwehr, Zuspiel, Schlag. Möglichst lange ohne Fehler."
  ],
  punkte: [
    "Abwehr: tief, Plattform früh bilden, Ball hoch vor den Körper.",
    "Schlag kontrolliert auf die Körpermitte des Partners, Tempo langsam steigern.",
    "Fehlerserie zählen: Wie viele Wechsel schafft ihr?"
  ],
  fehler: [
    ["Abwehr fliegt zurück zum Schläger.", "Ball zuerst hoch nach oben spielen, dann erst weiter."]
  ],
  leichter: "Statt Schlag nur gezielter Lob oder Pass.",
  schwerer: "Schlag auf die Seite, Abwehr mit Schritt oder Abrollen.",
  material: "1 Ball pro Paar.",
  coach: "Zählt die längste Serie pro Paar.",
  sk: { f: 0, v: [7, 15], el: [
    ["p", 2, 11, "1"], ["p", 7.5, 11, "2"],
    ["a", "ang", 2.4, 10.6, 7.1, 10.8], ["a", "pass", 7.4, 11.4, 7.1, 12.8, -0.8], ["a", "zsp", 6.8, 13, 2.3, 11.4, -1.2],
    ["t", 4.7, 9.4, "5 bis 6 m"]
  ]}
},
// ---------------- VORBEREITENDE ÜBUNGEN ----------------
{
  id: "annahme-zielzone", t: "Annahme auf Zielzone 0 bis 3", p: "vorb", int: 1, min: [12, 15], sp: [5, 12], n: 1,
  th: ["annahme", "sideout", "aufschlag"],
  kurz: "Aufschläger gegen 3 Annehmer, jede Annahme wird bewertet.",
  ziel: "Annahme unter Druck sicher in die Zielzone bringen und Fortschritt messbar machen.",
  ablauf: [
    "Pro Netz: 1 bis 2 Aufschläger, 3 Annehmer (Positionen 5, 6 und 1), ein Zuspieler steht als Ziel in der Zielzone.",
    "Jede Annahme wird laut bewertet (Skala unten).",
    "Nach 10 Annahmen wechselt eine Person: ein Annehmer wird Aufschläger.",
    "Mit 2 Netzen laufen 2 Gruppen gleichzeitig."
  ],
  wertung: [
    ["3", "Perfekt: Zuspieler hat alle Optionen, auch die Mitte."],
    ["2", "Gut: Zuspieler muss sich bewegen, Mitte noch möglich."],
    ["1", "Schlecht: nur noch hoher Ball nach aussen."],
    ["0", "Fehler oder Ass."]
  ],
  punkte: [
    "Vor dem Aufschlag zum Aufschläger ausrichten, Gewicht vorne.",
    "Plattform zur Zielzone winkeln, Beine arbeiten, Arme bleiben ruhig.",
    "Naht absprechen, laut „Meiner“ rufen."
  ],
  fehler: [
    ["Arme schwingen beim Kontakt.", "Plattform ruhig halten, Energie kommt aus den Beinen."],
    ["Annehmer stehen zu tief und nehmen kurze Bälle im Fallen.", "Einen Schritt nach vorne. Tiefe Aufschläge sind leichter rückwärts zu erreichen als kurze."]
  ],
  leichter: "Aufschlag aus der Feldmitte oder nur Flatteraufschlag.",
  schwerer: "Sprungaufschlag erlaubt oder nur 2 Annehmer für das ganze Feld.",
  material: "10 bis 15 Bälle, Ballwagen, eine Person zählt.",
  coach: "Ziel ist ein Schnitt ab 2,0. Werte laut zählen und am Schluss nennen.",
  sk: { v: [-1.2, 19], el: [
    ["z", 5, 9.2, 2.2, 1.8, "Zielzone"],
    ["p", 6, -0.6, "S"], ["p", 1.8, 15, "A"], ["p", 4.5, 15.6, "L"], ["p", 7.2, 15, "A"], ["p", 6.1, 10, "Z"],
    ["a", "auf", 6, -0.1, 4.6, 15, 0.6], ["a", "pass", 4.5, 15, 5.9, 10.6, -0.6]
  ]}
},
{
  id: "aufschlag-zonen", t: "Aufschlag auf Zonen", p: "vorb", int: 1, min: [10, 15], sp: [4, 14], n: 1,
  th: ["aufschlag", "eigenfehler"],
  kurz: "Gezielt in markierte Zonen aufschlagen. Treffer zählen, Fehler kosten.",
  ziel: "Aufschlag mit Druck, aber ohne unnötige Fehler. Eigenes Ritual festigen.",
  ablauf: [
    "Im Gegnerfeld 3 Zonen mit Hütchen oder Matten markieren: tief Zone 1, tief Zone 5, kurz Zone 2.",
    "Jeder Spieler hat 10 Aufschläge und sagt vor jedem Aufschlag die Zielzone an.",
    "Wertung siehe unten. Wer hat nach 10 Aufschlägen am meisten Punkte?",
    "Bälle auf beiden Seiten einsammeln und von der anderen Seite weiter aufschlagen."
  ],
  wertung: [
    ["+2", "Angesagte Zone getroffen."],
    ["+1", "Im Feld, aber nicht in der Zone."],
    ["−1", "Aufschlagfehler."]
  ],
  punkte: [
    "Vor jedem Aufschlag das gleiche Ritual (zum Beispiel 2 Mal tippen, durchatmen).",
    "Ballwurf immer gleich hoch und vor der Schlagschulter.",
    "Im Spiel gilt: druckvoll und sicher schlägt riskant und im Netz."
  ],
  fehler: [
    ["Ballwurf jedes Mal anders.", "10 Würfe ohne Schlag üben, Ball soll auf die gleiche Stelle fallen."]
  ],
  leichter: "Zonen grösser machen, näher an der Grundlinie aufschlagen.",
  schwerer: "Nach 2 Fehlern in Folge wieder bei 0 beginnen.",
  material: "Viele Bälle, 6 bis 9 Hütchen oder 3 Matten.",
  coach: "Fehlerquote pro Spieler notieren, das ist der wichtigste Wert.",
  sk: { v: [-1, 19.5], el: [
    ["z", 0, 0, 3, 3, "Zone 1"], ["z", 6, 0, 3, 3, "Zone 5"], ["z", 6, 6, 3, 3, "Zone 2"],
    ["p", 2, 19, "S"], ["p", 7, 19, "S"],
    ["a", "auf", 2, 18.5, 1.5, 1.6, -0.6], ["a", "auf", 7, 18.5, 7.4, 7.6, 0.5]
  ]}
},
{
  id: "zuspiel-bewegung", t: "Zuspiel aus der Bewegung", p: "vorb", int: 1, min: [10, 15], sp: [4, 10], n: 1,
  th: ["zuspiel", "schwierig"],
  kurz: "Trainer spielt Bälle in alle Ecken, Spieler laufen hin und stellen hoch auf Position 4.",
  ziel: "Aus ungenauen Pässen einen angreifbaren hohen Ball machen, auch als Nicht-Zuspieler.",
  ablauf: [
    "Trainer steht im Feld und spielt Bälle in verschiedene Zonen: nah am Netz, an die 3-m-Linie, nach aussen.",
    "Ein Spieler läuft hin und stellt hoch auf Position 4. Ziel ist ein Punkt etwa 1 m vom Netz und 1 m innerhalb der Seitenlinie.",
    "Ein Fänger auf Position 4 bewertet laut (Skala unten).",
    "Alle machen mit, nicht nur die Zuspieler: Bei schlechter Annahme spielt oft jemand anders zu.",
    "Wer weit weg vom Netz steht, darf den Ball auch unten (Bagger) hoch stellen."
  ],
  wertung: [
    ["2", "Ball landet im Zielkreis, ideal angreifbar."],
    ["1", "Angreifbar, aber ungenau."],
    ["0", "Nicht angreifbar oder Fehler."]
  ],
  punkte: [
    "Zuerst zum Ball laufen, dann stehen, dann spielen.",
    "Körper zum Ziel drehen, bevor der Ball kommt.",
    "Lieber hoch und 2 m vom Netz als eng und schnell."
  ],
  fehler: [
    ["Ball wird zu eng ans Netz gestellt.", "Ziel bewusst 1 bis 2 m vom Netz wählen."],
    ["Spieler spielen im Laufen.", "Ein Schritt früher da sein, Füsse stehen beim Kontakt."]
  ],
  leichter: "Trainer wirft die Bälle statt sie zu spielen.",
  schwerer: "Ziel abwechselnd Position 4 und 2 (rückwärts), Trainer sagt das Ziel erst beim Zuspiel an.",
  material: "Ballwagen, 1 Hütchen oder Reifen als Ziel.",
  coach: "Bälle bewusst schlecht anspielen, damit es echte Notbälle sind.",
  sk: { v: [7, 18.5], el: [
    ["z", 0.4, 9.4, 1.8, 1.6, "Ziel"],
    ["p", 5, 16.5, "T"], ["p", 6.2, 12.8, "X"], ["p", 1.3, 10.6, "X"],
    ["a", "wurf", 5, 16, 3.4, 13.6, -0.6], ["a", "lauf", 6, 12.8, 3.8, 13.4],
    ["a", "zsp", 3.4, 13.4, 1.4, 10.2, -1.5],
    ["t", 7.5, 17.5, "Bälle in alle Ecken"]
  ]}
},
// ---------------- SCHWERPUNKTE ----------------
{
  id: "sideout-konto", t: "Sideout-Konto", p: "schwer", int: 3, min: [20, 25], sp: [10, 14], n: 1,
  th: ["sideout", "annahme", "eigenfehler", "angriff"],
  kurz: "6 gegen 6. Sideout gibt Punkte, eigene Fehler kosten doppelt.",
  ziel: "Das Annahmeteam lernt, im Sideout sicher statt riskant zu spielen. Serien entstehen meist durch eigene Fehler.",
  ablauf: [
    "Team A steht in Annahme, Team B schlägt auf. Der Ballwechsel wird zu Ende gespielt.",
    "Team A führt ein Konto und zählt nach jedem Ballwechsel laut.",
    "Bei +5 rotiert Team A eine Position weiter. Bei −5 beginnt das Konto in dieser Rotation neu bei 0.",
    "Nach 3 Rotationen tauschen die Teams die Rollen."
  ],
  wertung: [
    ["+1", "Sideout gewonnen."],
    ["−1", "Team B gewinnt den Ballwechsel verdient (Block, Ass, guter Angriff)."],
    ["−2", "Eigener Fehler: Annahme, Zuspiel, Angriff ins Aus oder ins Netz, Netzberührung."]
  ],
  punkte: [
    "Annahme hoch und zur Mitte. Eine 2er-Annahme ist gut genug.",
    "Vor jedem Aufschlag klären: Wer nimmt die Naht zwischen zwei Annehmern?",
    "Schlechter Ball heisst: kontrolliert tief ins Feld spielen, kein Risikoschlag."
  ],
  fehler: [
    ["Angreifer schlagen aus der 1er-Annahme voll ins Aus.", "Fehlerart sofort laut benennen („Eigenfehler, minus 2“)."],
    ["Annehmer stehen zu weit hinten und nehmen kurze Aufschläge im Fallen.", "Grundstellung einen Schritt weiter vorne."]
  ],
  leichter: "Nur Flatteraufschlag aus dem Stand. Rotation schon bei +4.",
  schwerer: "Eigener Fehler −3. Sprungaufschlag erlaubt. Rotation erst bei +6.",
  material: "10 bis 12 Bälle, Leibchen für zwei Teams, eine Person zählt das Konto.",
  coach: "Fehlerart laut benennen. Aufschlagfehler von Team B zählen 0 und werden wiederholt.",
  sk: { v: [-1.2, 18.6], el: [
    ["z", 5.2, 9.2, 1.8, 1.3, "Zielzone"],
    ["p", 6, -0.6, "S"], ["p", 1.5, 8.4, "B"], ["p", 4.5, 8.4, "B"], ["p", 7.5, 8.4, "B"],
    ["p", 1.6, 15.2, "A"], ["p", 4.5, 14.8, "L"], ["p", 7.4, 15.2, "A"], ["p", 7.6, 12.2, "Z"], ["p", 4, 10.3, "M"], ["p", 8.5, 10.6, "D"],
    ["a", "auf", 6, -0.1, 4.6, 14.3, 0.6], ["a", "pass", 4.5, 14.3, 5.9, 10.2, -0.5],
    ["a", "lauf", 7.4, 11.7, 6.4, 10.2], ["a", "lauf", 1.6, 14.7, 1, 11.6, 0.4],
    ["a", "zsp", 6, 9.9, 1.2, 10.4, 1.4], ["a", "ang", 1.2, 10.3, 2.6, 2.4]
  ]}
},
{
  id: "plan-b", t: "Plan B: Schwierige Bälle verwerten", p: "schwer", int: 2, min: [18, 22], sp: [8, 14], n: 1,
  th: ["schwierig", "angriff", "zuspiel", "eigenfehler"],
  kurz: "Trainer spielt schlechte Bälle zu. Angreifer wählt: tief in Zone 1 oder 5, Shot, Hinterfeld.",
  ziel: "Aus schwierigen Situationen den Gegner unter Druck setzen, statt ihm einen kontrollierten Konter zu schenken.",
  ablauf: [
    "Team A: 3 Angreifer (Position 4, Position 2, Hinterfeld), dazu Libero und Zuspieler. Team B: Block und Abwehr, mindestens 4 Spieler.",
    "Der Trainer spielt Team A einen schwierigen Ball zu: tief, nach aussen oder nah ans Netz.",
    "Team A macht daraus einen hohen Ball. Der Angreifer wählt eine Lösung: hart an den Block nach aussen, tief in Zone 1 oder 5, Shot hinter den Block oder Hinterfeldangriff.",
    "Der Ballwechsel wird zu Ende gespielt. Nach 6 Bällen wechseln die Angreifer die Position."
  ],
  wertung: [
    ["+2", "Direkter Punkt."],
    ["+1", "Gegner ist aus dem System: kann nur noch hoch oder gar nicht kontern."],
    ["0", "Gegner kontert kontrolliert."],
    ["−2", "Eigenfehler (Netz, Aus, Doppelberührung)."]
  ],
  punkte: [
    "Bei schlechtem Ball hoch und 2 bis 3 m vom Netz stellen, nicht eng.",
    "Angreifer schaut vor dem Anlauf, wo der Block steht.",
    "Ziel ist den Gegner bewegen, nicht den Punkt erzwingen. Eigenfehler ist der schlechteste Ausgang."
  ],
  fehler: [
    ["Volles Risiko gegen den Doppelblock, Ball im Netz oder im Aus.", "Lösung vorher ansagen: „tief 1“, „Shot“, „Block aus“."],
    ["Zu enges Zuspiel aus der Not.", "Weiter weg vom Netz stellen, dann hat der Angreifer Platz."]
  ],
  leichter: "Trainer wirft statt spielt, Team B nur mit 1 Blocker.",
  schwerer: "Immer Doppelblock. Pro Runde muss jede Lösung mindestens einmal vorkommen.",
  material: "Ballwagen, 4 Hütchen für die Zonen 1 und 5 im Gegnerfeld.",
  coach: "Laut ansagen, ob der Gegner „aus dem System“ ist. Das zählt wie ein halber Punkt.",
  sk: { v: [-0.5, 18.5], el: [
    ["z", 0, 0, 3, 3, "tief 1"], ["z", 6, 0, 3, 3, "tief 5"],
    ["p", 7.2, 8.4, "B"], ["p", 8.2, 8.4, "B"], ["p", 4.5, 4, "G"], ["p", 1.5, 3.8, "G"], ["p", 7.5, 4, "G"],
    ["p", 8.6, 17.2, "T"], ["p", 6.4, 15.5, "L"], ["p", 1.2, 11.5, "A"], ["p", 4.5, 12.2, "Z"], ["p", 7.6, 11, "D"],
    ["a", "wurf", 8.4, 16.8, 6.8, 15.7, 0.5], ["a", "pass", 6.3, 15.1, 4.6, 12.7, -0.4],
    ["a", "zsp", 4.5, 12, 1.2, 10.6, 1.6], ["a", "ang", 1.2, 10.4, 1.4, 1.6], ["a", "ang", 1.4, 10.4, 7.4, 1.4, -0.8],
    ["t", 2.6, 13.6, "hoch, 2 m vom Netz"]
  ]}
},
{
  id: "hinterfeld-freeball", t: "Hinterfeldangriff aus Freeball", p: "schwer", int: 2, min: [15, 20], sp: [8, 14], n: 1,
  th: ["angriff", "schwierig", "konter"],
  kurz: "Trainer spielt einen Freeball, Team A greift über Hinterfeld Mitte oder rechts an.",
  ziel: "Den Hinterfeldangriff als echte Waffe aufbauen: Ball hoch, Angriff tief ins Feld.",
  ablauf: [
    "Trainer spielt einen leichten Ball (Freeball) über das Netz auf Team A.",
    "Libero oder Annehmer passt zum Zuspieler. Der Zuspieler stellt hoch auf Hinterfeld Mitte (Position 6) oder rechts (Position 1).",
    "Der Angreifer springt hinter der 3-m-Linie ab und schlägt tief ins Gegnerfeld. Team B verteidigt mit Block und Abwehr.",
    "Ballwechsel zu Ende spielen. Nach 5 Bällen wechseln die Angreifer."
  ],
  wertung: [
    ["+2", "Punkt."],
    ["+1", "Ball landet tief (hinter der 3-m-Linie) im Gegnerfeld und bleibt im Spiel."],
    ["−1", "Eigenfehler oder Fuss auf der 3-m-Linie beim Absprung."]
  ],
  punkte: [
    "Anlauf 4 bis 5 m hinter der 3-m-Linie beginnen.",
    "Zuspiel hoch und gut 1 m hinter der 3-m-Linie zum Netz hin, so dass der Angreifer nach vorne springt.",
    "Ball vor dem Körper treffen und nach unten in die Tiefe schlagen, nicht flach."
  ],
  fehler: [
    ["Absprung auf oder über der 3-m-Linie.", "Hütchen 50 cm hinter die Linie als Absprungmarke legen. Ein Hinterspieler darf beim Absprung die Linie weder berühren noch übertreten."],
    ["Zuspiel zu nah am Netz.", "Zuspieler bekommt ein Ziel: Ball soll ca. 1 m vor der 3-m-Linie herunterkommen."]
  ],
  leichter: "Ohne Block, Angriff aus dem Stand zum Hinterfeld.",
  schwerer: "Freeball wird schwieriger (tief, seitlich). Zuspieler entscheidet zwischen Position 4 und Hinterfeld.",
  material: "Ballwagen, 2 Hütchen als Absprungmarke.",
  coach: "Auf den Absprung hinter der Linie achten, sonst zählt der Punkt nicht.",
  sk: { v: [-0.5, 19], el: [
    ["z", 0, 0, 9, 4, "tief"],
    ["p", 4.5, 7.5, "T"], ["p", 2.5, 8.4, "B"], ["p", 5.5, 8.4, "B"],
    ["p", 7.2, 16.2, "L"], ["p", 6.2, 10.1, "Z"], ["p", 4.5, 17.2, "A"], ["k", 4.5, 12.6],
    ["a", "wurf", 4.5, 8, 6.8, 15.6, 0.8], ["a", "pass", 7.1, 15.6, 6.4, 10.7, 0.5],
    ["a", "lauf", 4.5, 16.7, 4.5, 13.2], ["a", "zsp", 6, 10.4, 4.6, 12.6, -0.8], ["a", "ang", 4.5, 12.4, 3.4, 1.8],
    ["t", 2.2, 13.6, "Absprung hinter 3 m"]
  ]}
},
{
  id: "block-abwehr-konter", t: "Block, Abwehr, Konter", p: "schwer", int: 3, min: [18, 22], sp: [10, 14], n: 1,
  th: ["block", "abwehr", "konter"],
  kurz: "Team B greift aus Trainer-Zuspiel an, Team A blockt, verteidigt und spielt den Konter.",
  ziel: "Breakpunkte machen: Block stellen, Abwehr hoch zur Mitte, schnell umschalten.",
  ablauf: [
    "Trainer steht auf der Seite von Team B am Netz und stellt einem Angreifer von Team B zu.",
    "Team A stellt einen Doppelblock, die Abwehr steht dahinter.",
    "Team A verteidigt und spielt den Konter. Der Ballwechsel wird zu Ende gespielt.",
    "Nach 6 Bällen rotiert Team A. Nach 3 Rotationen Rollen tauschen."
  ],
  wertung: [
    ["+2", "Blockpunkt."],
    ["+1", "Punkt im Konter."],
    ["−1", "Team B macht den Punkt."]
  ],
  punkte: [
    "Block: Schritte fertig vor dem Sprung, Hände über das Netz schieben.",
    "Abwehr steht zum Angreifer, nicht zum Ball. Gewicht vorne.",
    "Nach der Landung sofort drehen und öffnen: Blocker werden Angreifer."
  ],
  fehler: [
    ["Blocker springen zu früh.", "Erst auf den Angreifer schauen, mit seinem Absprung springen."],
    ["Nach der Abwehr kommt keiner zum Angriff.", "Laut „Konter“ rufen, Aussen und Mitte lösen sich sofort vom Netz."]
  ],
  leichter: "Angriffe nur halbe Kraft oder nur von Position 4.",
  schwerer: "Trainer stellt frei auf Position 4, 2 oder Mitte, der Block muss lesen.",
  material: "Ballwagen beim Trainer, Leibchen.",
  coach: "Erst lesen, dann springen. Nach jeder Landung „drehen und öffnen“.",
  sk: { v: [4.5, 18.6], el: [
    ["p", 6.2, 8, "T"], ["p", 8, 6.8, "G"],
    ["p", 8.2, 9.6, "D"], ["p", 7.3, 9.6, "M"],
    ["p", 1.2, 12.4, "A"], ["p", 1.8, 16, "L"], ["p", 4.5, 16.6, "A"], ["p", 7.6, 15.5, "Z"],
    ["a", "zsp", 6.2, 7.6, 7.8, 7.5, -0.6], ["a", "ang", 8, 7.2, 2.2, 15.5, 0.3],
    ["a", "pass", 2.2, 15.4, 6.2, 11.5, 1.0], ["a", "lauf", 7.5, 15, 6.7, 12], ["a", "lauf", 7.2, 10.1, 5.4, 12.6, 0.4]
  ]}
},
// ---------------- SPIELFORMEN ----------------
{
  id: "problem-rotation", t: "Problem-Rotation knacken", p: "spiel", int: 3, min: [18, 25], sp: [12, 14], n: 1,
  th: ["rotation", "sideout", "konter"],
  kurz: "6 gegen 6, jeder Ballwechsel startet in der Rotation, die im Spiel am meisten Punkte kostet.",
  ziel: "Die schwächste Rotation so oft spielen, bis Laufwege und Lösungen sitzen.",
  ablauf: [
    "Vorher die Problem-Rotation festlegen und als Notiz ins Training schreiben (zum Beispiel „Läufer 3“).",
    "Team A steht in dieser Rotation, Team B rotiert normal.",
    "Ballwechsel abwechselnd: einmal nimmt Team A an (Sideout), einmal schlägt Team A auf (Breakpunkt).",
    "Gewinnt Team A beide Ballwechsel nacheinander, ist die Rotation „geknackt“: 1 Punkt, dann von vorne.",
    "Spielzeit in Runden à 6 Minuten. Wie oft knackt Team A die Rotation?"
  ],
  punkte: [
    "Annahmeformation und Laufweg des Zuspielers vorher im Stand durchgehen.",
    "Eine einfache Lösung ansagen: „Bei schlechter Annahme hoch nach aussen“.",
    "Nach jedem Ballwechsel kurz: Was hat funktioniert?"
  ],
  fehler: [
    ["Laufwege kreuzen sich, Annehmer behindern den Zuspieler.", "Formation im Stand zeigen, dann 3 Bälle langsam ohne Gegner."],
    ["Aufstellungsfehler (Positionen beim Aufschlag falsch).", "Vor dem Start jeden Spieler seinen Nachbarn links, rechts, vorne oder hinten nennen lassen."]
  ],
  leichter: "Team B schlägt nur leicht auf. Für das Knacken reicht ein gewonnener Sideout.",
  schwerer: "3 Ballwechsel in Folge nötig. Team B darf voll aufschlagen.",
  material: "Leibchen, Ballwagen.",
  coach: "Vor dem Start 2 Minuten Formation und Laufwege dieser Rotation durchgehen.",
  sk: { v: [7.5, 18.6], el: [
    ["t", 4.5, 8.2, "Beispiel: Zuspieler vorne Mitte"],
    ["p", 4.8, 9.8, "Z"], ["p", 0.9, 10.6, "M"], ["p", 8.4, 10.4, "D"],
    ["p", 1.7, 14.6, "A"], ["p", 4.5, 15.4, "L"], ["p", 7.3, 14.6, "A"],
    ["a", "lauf", 4.9, 10.3, 5.8, 10.2], ["a", "lauf", 1, 11.1, 3.6, 11.2, 0.4],
    ["z", 5.2, 9.2, 1.8, 1.3, ""]
  ]}
},
{
  id: "serienbrecher", t: "Serienbrecher", p: "spiel", int: 3, min: [15, 20], sp: [12, 14], n: 1,
  th: ["sideout", "eigenfehler", "kopf"],
  kurz: "6 gegen 6. Nach 2 verlorenen Ballwechseln in Folge gibt es ein kurzes Reset und einen Bonusball.",
  ziel: "Gegnerserien früh stoppen: ruhig bleiben, einfache Lösung, keine Eigenfehler.",
  ablauf: [
    "Normaler Satz bis 15.",
    "Verliert ein Team 2 Ballwechsel in Folge, ruft es „Reset“: 5 Sekunden Kreis, ein Wort als Plan (zum Beispiel „hoch“ oder „tief“).",
    "Danach nimmt dieses Team den nächsten Aufschlag an. Gewinnt es den Ballwechsel, ist die Serie gebrochen: 2 Punkte statt 1.",
    "Macht das Team im Reset-Ball einen Eigenfehler, bekommt der Gegner 2 Punkte."
  ],
  wertung: [
    ["+2", "Serie gebrochen (Reset-Ball gewonnen)."],
    ["+2 für Gegner", "Eigenfehler im Reset-Ball."],
    ["+1", "Alle anderen Ballwechsel."]
  ],
  punkte: [
    "Reset kurz halten: Blickkontakt, ein Wort, los.",
    "Im Reset-Ball: Annahme hoch, Angriff sicher ins Feld.",
    "Wer die Serie bricht, feiert kurz. Das gehört dazu."
  ],
  fehler: [
    ["Das Reset wird zur Diskussion.", "Höchstens 5 Sekunden, der Captain sagt das Wort."]
  ],
  leichter: "Reset schon nach 1 verlorenem Ballwechsel erlaubt.",
  schwerer: "Satz startet bei 10:13 für das schwächere Team.",
  material: "Leibchen, Punktetafel.",
  coach: "Darauf achten, ob das Team im Reset-Ball wirklich sicher spielt.",
  sk: { v: [-0.5, 18.6], el: [
    ["p", 1.5, 3, "G"], ["p", 4.5, 3, "G"], ["p", 7.5, 3, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 4, 13.8, "X"], ["p", 5, 13.8, "X"], ["p", 3.6, 14.8, "X"], ["p", 5.4, 14.8, "X"], ["p", 4, 15.8, "X"], ["p", 5, 15.8, "X"],
    ["t", 4.5, 17.4, "Reset: 5 s Kreis, ein Wort"]
  ]}
},
{
  id: "kleinfeld-3gegen3", t: "Kleinfeld 3 gegen 3", p: "spiel", int: 2, min: [15, 30], sp: [6, 12], n: 1,
  th: ["spass", "abwehr", "angriff", "schwierig"],
  kurz: "Feld längs geteilt, auf jeder Hälfte 3 gegen 3. Viele Ballkontakte, jeder macht alles.",
  ziel: "Viele Kontakte und viele unperfekte Situationen: abwehren, aus der Not stellen, clever angreifen.",
  ablauf: [
    "Feld längs in zwei Hälften teilen (je 4,5 m breit). Auf jeder Hälfte spielen 3 gegen 3.",
    "Aufschlag von der Grundlinie ins halbe Feld. Nach jedem Sideout rotieren.",
    "Sätze bis 15. Sieger wechseln eine Hälfte nach rechts, Verlierer bleiben.",
    "Mit 2 Netzen: 4 Felder, oder grössere Gruppen mit fliegendem Wechsel."
  ],
  wertung: [
    ["+1", "Jeder gewonnene Ballwechsel."],
    ["+2", "Punkt mit Hinterfeldangriff (Absprung hinter der 3-m-Linie)."]
  ],
  punkte: [
    "Viel reden: „Meiner“, „hoch“, „frei“.",
    "Aus schwierigen Bällen clever spielen: Shot, tief, auf freie Stelle.",
    "Jeder stellt zu, wenn der zweite Ball zu ihm kommt."
  ],
  fehler: [
    ["Zwei Spieler stehen hinten, einer allein vorne.", "Grundstellung als Dreieck: einer vorne am Netz, zwei hinten."]
  ],
  leichter: "Kein Angriff mit Sprung, nur Shot oder Lob.",
  schwerer: "Nur Hinterfeldangriff erlaubt, oder 2 gegen 2.",
  material: "Seil, Band oder Hütchen zum Teilen des Felds.",
  coach: "Nach jedem Satz wechseln, damit alle gegen alle spielen.",
  sk: { v: [-0.5, 18.6], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 1.3, 7.8, "X"], ["p", 1.2, 3, "X"], ["p", 3.4, 3.2, "X"], ["p", 5.7, 7.8, "X"], ["p", 5.8, 3, "X"], ["p", 7.9, 3.2, "X"],
    ["p", 3.2, 10.2, "X"], ["p", 1.2, 15, "X"], ["p", 3.4, 15, "X"], ["p", 7.6, 10.2, "X"], ["p", 5.6, 15, "X"], ["p", 7.8, 15, "X"],
    ["t", 2.25, 18.4, "Feld 1"], ["t", 6.75, 18.4, "Feld 2"]
  ]}
},
// ---------------- FINISH ----------------
{
  id: "auslaufen-ein-satz", t: "Auslaufen und ein Satz pro Spieler", p: "cool", int: 1, min: [5, 10], sp: [2, 20], n: 0,
  th: ["kopf"],
  kurz: "Locker auslaufen, im Kreis dehnen. Jeder sagt einen Satz: Was nehme ich mit?",
  ziel: "Runterfahren und das Training gemeinsam abschliessen.",
  ablauf: [
    "2 Minuten locker traben oder gehen.",
    "Im Kreis: Hüftbeuger, Waden, Brust und Schulter je 30 s pro Seite.",
    "Jeder sagt einen Satz: Was nehme ich aus dem Training mit?",
    "Wer das Training geleitet hat, nennt die Zahlen des Abends (zum Beispiel Annahme-Schnitt, Konto) und das nächste Training."
  ],
  punkte: [
    "Kurz halten, nicht diskutieren.",
    "Ehrlich sein: auch „heute lief es nicht“ ist ein Satz."
  ],
  fehler: [
    ["Alle stehen nur rum.", "Wer spricht, gibt den Ball weiter. Nur wer den Ball hat, redet."]
  ],
  leichter: "Nur Auslaufen und Dehnen.",
  schwerer: "Jeder nennt zusätzlich einen Mitspieler, der heute stark war.",
  material: "1 Ball.",
  coach: "Zahlen des Abends nennen und das nächste Training ankündigen."
},
// ---------------- PAKET 2 (11.12.2026) ----------------
{
  id: "netz-staffel", t: "Volleyball-Staffel", p: "hk", int: 2, min: [6, 8], sp: [6, 20], n: 0,
  th: ["athletik", "spass"],
  kurz: "Staffel in Teams mit Volleyball-Bewegungen: Sprint, Sidestep, Blocksprung, rückwärts zurück.",
  ziel: "Puls hoch und die typischen Bewegungen aufwärmen, mit etwas Wettkampf.",
  ablauf: [
    "2 bis 3 Teams à 3 bis 6 Spieler stehen hinter der Grundlinie.",
    "Strecke: Sprint bis zur 3-m-Linie, Sidestep entlang der Linie bis zur Seitenlinie, Sprint zum Netz, 2 Blocksprünge, rückwärts zurück zur Grundlinie.",
    "Abklatschen, der Nächste startet. Jeder läuft 3 bis 4 Mal.",
    "Ab Runde 3: Jeder trägt einen Ball und spielt ihn am Netz mit oberem Zuspiel einmal hoch zu sich selbst."
  ],
  punkte: [
    "Sidestep: Hüfte tief, Füsse kreuzen nicht.",
    "Blocksprung: Hände über das Netz, auf beiden Füssen leise landen.",
    "Rückwärts mit kurzen Schritten, Blick nach vorne."
  ],
  fehler: [
    ["Wendepunkte werden abgekürzt.", "Hütchen an die Wendepunkte stellen."],
    ["Harte, laute Landungen am Netz.", "Leise landen, Knie zeigen in Richtung Zehen."]
  ],
  leichter: "Ohne Blocksprünge, nur Laufen.",
  schwerer: "Vor dem Netz zusätzlich einmal abrollen oder hechten.",
  material: "6 bis 8 Hütchen, 1 Ball pro Team.",
  coach: "Erste Runde locker, ab Runde 2 Wettkampf.",
  sk: { v: [8.3, 19.6], el: [
    ["k", 1.6, 12.3], ["k", 7.8, 12.3],
    ["p", 1.6, 19, "X"], ["p", 2.6, 19, "X"], ["p", 3.6, 19, "X"],
    ["a", "lauf", 1.6, 18.5, 1.6, 12.8], ["a", "lauf", 2, 12, 7.4, 12], ["a", "lauf", 7.8, 11.6, 7.8, 9.8],
    ["a", "lauf", 7.2, 10.2, 3.8, 18.4, 0.8],
    ["t", 4.7, 11.6, "Sidestep"], ["t", 6.1, 10.1, "2 Blocksprünge"], ["t", 6.6, 16.4, "rückwärts"]
  ]}
},
{
  id: "landen-lernen", t: "Füsse, Knie und Landung", p: "mobi", int: 1, min: [8, 10], sp: [2, 20], n: 0,
  th: ["koerper", "athletik"],
  kurz: "6 Stationen für Sprunggelenk, Gleichgewicht und saubere Landungen, bevor viel gesprungen wird.",
  ziel: "Sprunggelenk beweglich machen und saubere Landungen vorbereiten.",
  ablauf: [
    "Alle machen die Stationen gleichzeitig, einer zählt vor.",
    "Ruhig und genau arbeiten, Qualität vor Höhe.",
    "Bei den Sprüngen leise landen und die Landung kurz halten."
  ],
  st: [
    ["Knie zur Wand", "8 pro Seite", "Fuss eine Handbreit vor der Wand, Knie zur Wand schieben, Ferse bleibt am Boden."],
    ["Einbeiniges Wadenheben", "10 pro Seite", "Langsam hoch, 2 s oben halten, langsam runter. Festhalten an der Wand ist erlaubt."],
    ["Einbeinstand mit Ball", "30 s pro Seite", "Auf einem Bein stehen, Partner wirft zu, mit oberem Zuspiel zurück."],
    ["Seitliche Hüpfer über eine Linie", "20 s", "Klein und schnell, auf den Fussballen."],
    ["Strecksprung und Landung halten", "6", "Leise landen und 2 s halten. Knie zeigen in Richtung Zehen."],
    ["Einbeinige Landung", "4 pro Seite", "Kleiner Hüpfer nach vorne auf ein Bein, 2 s stabil halten."]
  ],
  punkte: [
    "Knie fallen bei der Landung nicht nach innen.",
    "Leise landen: Hüfte und Knie federn mit.",
    "Lieber kleiner springen und sauber landen."
  ],
  fehler: [
    ["Knie knickt bei der Landung nach innen.", "Kleiner springen, Knie bewusst über den zweiten Zeh führen."]
  ],
  leichter: "Einbeinstand ohne Ball, Landungen nur beidbeinig.",
  schwerer: "Einbeinstand auf einer weichen Matte, Landung nach seitlichem Hüpfer.",
  material: "Wand, Bälle, eine weiche Matte.",
  coach: "Bei jeder Landung auf die Knie schauen: nicht nach innen."
},
{
  id: "angriff-zwei-reihen", t: "Einschlagen in zwei Reihen", p: "spez", int: 2, min: [10, 12], sp: [6, 14], n: 1,
  th: ["angriff", "zuspiel"],
  kurz: "Zuspieler stellt abwechselnd auf Position 4 und 2, die Angreifer schlagen aus zwei Reihen ein.",
  ziel: "Anlauf und Schlag aufwärmen, Timing mit dem Zuspieler finden.",
  ablauf: [
    "Zuspieler steht am Netz zwischen Position 3 und 2. Ein Spieler wirft ihm aus der Feldmitte die Bälle zu.",
    "Aussenangreifer stehen in einer Reihe bei Position 4, Diagonalspieler und Mitte bei Position 2.",
    "Abwechselnd Angriff von 4 und von 2. Wer geschlagen hat, holt seinen Ball und stellt sich bei der anderen Reihe an.",
    "2 Spieler auf der anderen Seite sammeln die Bälle sofort ein.",
    "Erste 2 Runden halbe Kraft, dann voll. Letzte Runde mit Richtung: longline oder diagonal ansagen."
  ],
  punkte: [
    "Anlauf mit 3 bis 4 Schritten, der letzte Schritt ist der längste.",
    "Ball vor der Schlagschulter treffen, nicht über dem Kopf.",
    "Zuspieler: gleiche Höhe und gleicher Abstand zum Netz bei jedem Ball."
  ],
  fehler: [
    ["Angreifer läuft zu früh an und wartet unter dem Ball.", "Erst loslaufen, wenn der Ball beim Zuspieler ist."],
    ["Bälle rollen auf der anderen Seite herum.", "Sammler bringen Bälle sofort in den Wagen. Rollende Bälle unter den Füssen sind gefährlich."]
  ],
  leichter: "Ball wird vom Trainer direkt hoch zum Angreifer geworfen.",
  schwerer: "Mit Einerblock auf der Gegenseite. Angreifer muss die angesagte Richtung treffen.",
  material: "Ballwagen, viele Bälle.",
  coach: "Gegenseite sofort leer räumen, keine Bälle unter den Füssen.",
  sk: { v: [1.5, 16.6], el: [
    ["p", 5.8, 9.8, "Z"], ["p", 4.5, 14.6, "X"],
    ["p", 0.6, 13.4, "A"], ["p", 0.6, 14.4, "A"], ["p", 8.6, 13.4, "D"], ["p", 8.6, 14.4, "M"],
    ["p", 3, 3, "X"], ["p", 6.5, 3, "X"],
    ["a", "wurf", 4.5, 14.1, 5.7, 10.3, 0.4],
    ["a", "lauf", 0.7, 12.9, 1.2, 10.8], ["a", "zsp", 5.6, 9.9, 1.3, 10.1, 1.3], ["a", "ang", 1.3, 10, 7, 4],
    ["a", "zsp", 6, 9.9, 8, 10.1, -0.8], ["a", "ang", 8, 10, 2.5, 4.5]
  ]}
},
{
  id: "aufschlag-annahme-einspielen", t: "Aufschlag und Annahme einspielen", p: "spez", int: 1, min: [8, 10], sp: [4, 20], n: 1,
  th: ["aufschlag", "annahme"],
  kurz: "Zu zweit über das Netz: aufschlagen, annehmen, fangen, zurück. Abstand bis zur Grundlinie steigern.",
  ziel: "Aufschlag und Annahme aufwärmen, bevor im Training mit Druck aufgeschlagen wird.",
  ablauf: [
    "Paare stehen sich über das Netz gegenüber, zuerst etwa 6 m vom Netz.",
    "Spieler 1 schlägt auf, Spieler 2 nimmt an: Ball hoch vor sich, fangen.",
    "Spieler 2 schlägt zurück auf, Spieler 1 nimmt an.",
    "Nach je 5 Aufschlägen einen Meter weiter nach hinten, bis zur Grundlinie."
  ],
  punkte: [
    "Aufschläger: schon jetzt das eigene Ritual machen.",
    "Annehmer: Plattform früh bilden und zum Ziel winkeln, Ball über Kopfhöhe spielen.",
    "Erst locker, dann Tempo steigern."
  ],
  fehler: [
    ["Gleich mit vollem Sprungaufschlag beginnen.", "Erst 5 lockere Aufschläge, Schulter braucht Zeit."]
  ],
  leichter: "Aufschlag von unten oder aus der Feldmitte.",
  schwerer: "Annahme muss in eine Zone vor dem Netz, der Partner zählt die Treffer.",
  material: "1 Ball pro Paar.",
  coach: "Nach 5 Aufschlägen einen Meter weiter weg.",
  sk: { v: [-0.8, 18.8], el: [
    ["p", 2, 3, "1"], ["p", 2, 15, "2"], ["p", 6.8, 3, "1"], ["p", 6.8, 15, "2"],
    ["a", "auf", 2, 3.5, 2, 14.4, 0.8], ["a", "pass", 2.1, 14.5, 2.9, 12.8, -0.8],
    ["a", "auf", 6.8, 3.5, 6.8, 14.4, -0.8],
    ["a", "lauf", 6.8, 2.6, 6.8, 0.2], ["t", 5.2, 1.3, "Abstand steigern"]
  ]}
},
{
  id: "abwehr-kasten", t: "Abwehr gegen Schläge vom Kasten", p: "vorb", int: 2, min: [12, 15], sp: [4, 10], n: 1,
  th: ["abwehr"],
  kurz: "Trainer schlägt vom Kasten am Netz, 3 Abwehrspieler verteidigen und spielen den Ball hoch in die Feldmitte.",
  ziel: "Abwehrposition und hohe, spielbare Abwehr unter echtem Schlagtempo.",
  ablauf: [
    "Trainer steht auf einem Kasten auf der Gegnerseite, gegenüber unserer Position 2, und schlägt kontrolliert.",
    "3 Abwehrspieler stehen auf den Positionen 5, 6 und 1. Ein Spieler fängt als Ziel in der Feldmitte.",
    "Ziel: Abwehr hoch zur Feldmitte, etwa 3 m vom Netz.",
    "Nach 6 Bällen rotieren die Abwehrspieler eine Position weiter."
  ],
  wertung: [
    ["2", "Hoch und in der Zielzone."],
    ["1", "Spielbar, aber nicht im Ziel."],
    ["0", "Nicht spielbar oder zurück über das Netz."]
  ],
  punkte: [
    "Vor dem Schlag stehen: Gewicht vorne, Füsse breiter als die Schultern, dann nicht mehr bewegen.",
    "Arme vor dem Körper, Plattform früh.",
    "Ball nach oben spielen, nicht nach vorne. Hoch gibt dem Zuspieler Zeit."
  ],
  fehler: [
    ["Abwehrspieler laufen noch, während der Trainer schlägt.", "Kurz vor dem Schlag stoppen (Split-Step), dann reagieren."],
    ["Abwehr fliegt zurück über das Netz.", "Plattform flacher halten und Ball nach oben spielen."]
  ],
  leichter: "Trainer schlägt vom Boden aus und langsamer.",
  schwerer: "Trainer mischt harte Schläge, Shots und Lobs. Abwehr muss auch kurze Bälle holen.",
  material: "Kasten oder stabiler Tisch, Ballwagen, ein Spieler reicht die Bälle an.",
  coach: "Vor jedem Schlag „Stopp“ rufen lassen: Die Füsse stehen.",
  sk: { v: [5.5, 18.8], el: [
    ["z", 3.4, 11.3, 2.4, 1.8, "Ziel"],
    ["p", 7.6, 8.2, "T"], ["t", 7.6, 7.2, "auf Kasten"], ["p", 4.6, 12.2, "X"],
    ["p", 1.3, 15.2, "X"], ["p", 4.5, 16.8, "X"], ["p", 7.8, 15, "X"],
    ["a", "ang", 7.4, 8.6, 1.6, 14.7], ["a", "pass", 1.5, 14.7, 4.1, 12.4, -0.7]
  ]}
},
{
  id: "block-schritte", t: "Blockschritte mit Ball über dem Netz", p: "vorb", int: 2, min: [10, 12], sp: [4, 14], n: 1,
  th: ["block", "athletik"],
  kurz: "Partner hält den Ball über die Netzkante, der Blocker läuft hin, springt und umfasst den Ball von oben.",
  ziel: "Blockschritte, Absprung und Handhaltung über dem Netz festigen.",
  ablauf: [
    "Paare. Spieler 1 steht auf der Gegnerseite auf einer Bank oder einem Kasten und hält einen Ball knapp über der Netzkante.",
    "Er zeigt die Stelle an: Position 4, 3 oder 2.",
    "Der Blocker startet in der Mitte, läuft hin (kurz: Sidestep, weit: Kreuzschritt), springt beidbeinig ab und legt beide Hände von oben um den Ball.",
    "6 Blocks, dann Wechsel. Mit 2 Netzen laufen an jedem Netz 2 Paare."
  ],
  punkte: [
    "Zuerst die Schritte fertig, dann senkrecht springen.",
    "Hände über das Netz schieben, Finger gespreizt, Daumen nach oben.",
    "An derselben Stelle landen, nicht ins Netz driften."
  ],
  fehler: [
    ["Blocker driftet im Sprung seitlich weiter.", "Letzter Schritt bremst, dann senkrecht springen."],
    ["Netzberührung beim Block.", "Abstand zum Netz etwa eine Unterarmlänge, Hände erst oben nach vorne schieben."]
  ],
  leichter: "Ohne Ball, nur Schritte und Sprung.",
  schwerer: "Partner zeigt die Stelle erst spät. Zwei Blocker schliessen gemeinsam einen Doppelblock.",
  material: "Bank oder Kasten, Bälle.",
  coach: "Spieler auf der Bank lässt los, wenn der Blocker zu fest drückt. Netzberührung zählt als Fehler.",
  sk: { v: [6.5, 12.8], el: [
    ["p", 1.5, 8.3, "X"], ["p", 4.5, 8.3, "X"], ["p", 7.5, 8.3, "X"],
    ["t", 1.5, 7.3, "Pos. 4"], ["t", 4.5, 7.3, "Pos. 3"], ["t", 7.5, 7.3, "Pos. 2"],
    ["p", 4.5, 10.2, "M"],
    ["a", "lauf", 5, 10.6, 7.3, 9.9, 0.4], ["a", "lauf", 4, 10.6, 1.7, 9.9, -0.4],
    ["t", 4.5, 12, "Sidestep oder Kreuzschritt"]
  ]}
},
{
  id: "block-zu-angriff", t: "Vom Block zum Angriff", p: "vorb", int: 2, min: [10, 15], sp: [4, 12], n: 1,
  th: ["konter", "block", "angriff", "athletik"],
  kurz: "Blocken, landen, vom Netz lösen und direkt angreifen. Der wichtigste Laufweg für Breakpunkte.",
  ziel: "Schnell vom Block in den Anlauf kommen, damit nach einer Abwehr wirklich jemand angreift.",
  ablauf: [
    "Aussen und Mitte stehen am Netz in Blockposition.",
    "Auf ein Zeichen des Trainers springen beide zum Block.",
    "Nach der Landung drehen sie sich zur Feldmitte und laufen zu ihrem Anlaufpunkt, etwa 3 bis 4 m vom Netz.",
    "Der Trainer wirft dem Zuspieler einen Ball. Zuspieler stellt hoch nach aussen oder schnell in die Mitte, der Angreifer schlägt.",
    "5 Durchgänge, dann wechseln."
  ],
  punkte: [
    "Nach der Landung sofort Blick zum Ball.",
    "Am Anlaufpunkt sein, bevor der Ball beim Zuspieler ist.",
    "Zuspieler stellt auch bei einem späten Angreifer lieber hoch als gar nicht."
  ],
  fehler: [
    ["Angreifer bleibt am Netz und schlägt ohne Anlauf.", "Hütchen als Anlaufpunkt hinlegen."],
    ["Öffnen dauert zu lange.", "Laufweg 3 Mal ohne Ball üben: landen, drehen, 2 bis 3 Schritte zurück."]
  ],
  leichter: "Ohne Blocksprung, nur vom Netz lösen und angreifen.",
  schwerer: "Trainer spielt nach dem Block einen Ball ins Feld, das Team muss erst abwehren und dann kontern.",
  material: "Bälle, 2 Hütchen.",
  coach: "Hütchen als Anlaufpunkt. Erst öffnen, dann angreifen.",
  sk: { v: [5.6, 17.6], el: [
    ["k", 1.5, 13.3], ["k", 4, 12.8],
    ["p", 1.2, 9.7, "A"], ["p", 4.5, 9.7, "M"], ["p", 5.9, 10.8, "Z"], ["p", 6.8, 16, "T"],
    ["a", "lauf", 1.2, 10.2, 1.5, 12.8, 0.4], ["a", "lauf", 4.5, 10.2, 4.1, 12.3],
    ["a", "wurf", 6.6, 15.5, 6, 11.3, 0.4], ["a", "zsp", 5.7, 10.6, 1.4, 10.3, 1.3], ["a", "ang", 1.4, 10.1, 3, 6]
  ]}
},
{
  id: "aufschlag-gegen-annahme", t: "Aufschlag gegen Annahme", p: "schwer", int: 3, min: [18, 22], sp: [12, 14], n: 1,
  th: ["aufschlag", "annahme", "sideout", "eigenfehler"],
  kurz: "6 gegen 6. Guter Aufschlag gibt Bonus, Aufschlagfehler kostet doppelt. Druck auf beiden Seiten.",
  ziel: "Aufschläger lernen Druck ohne Fehler, Annehmer lernen Annahme unter Druck.",
  ablauf: [
    "Team A schlägt immer auf, Team B nimmt immer an. Der Ballwechsel wird zu Ende gespielt.",
    "Eine Person an der Seite bewertet jede Annahme laut von 0 bis 3.",
    "Satz bis 15, dann Rollen tauschen. Team A rotiert nach jedem Aufschlagwechsel wie im Spiel."
  ],
  wertung: [
    ["+1", "Ballwechsel gewonnen (für das Team, das gewinnt)."],
    ["+1 Bonus", "Für Team A, wenn die Annahme 0 oder 1 war."],
    ["+2 für B", "Aufschlagfehler von Team A."]
  ],
  punkte: [
    "Aufschläger sagt sein Ziel vorher leise an: Naht, kurz oder auf einen Spieler.",
    "Annehmer: hoch und zur Mitte, auch unter Druck.",
    "Team A: Nach einem guten Aufschlag den Block auf den erwarteten Angriff stellen."
  ],
  fehler: [
    ["Aufschläger gehen voll ins Risiko, viele Fehler.", "Aufschlagfehler kostet 2 Punkte. Das zwingt zur Balance."],
    ["Annahme wird nicht bewertet.", "Ohne laute Wertung gibt es keinen Bonus. Eine Person nur dafür bestimmen."]
  ],
  leichter: "Aufschlagfehler kostet nur 1 Punkt.",
  schwerer: "Team A muss mit Sprung oder Sprungflatter aufschlagen.",
  material: "Leibchen, Punktetafel.",
  coach: "Jede Annahme laut bewerten, sonst gibt es keinen Bonus.",
  sk: { v: [-1.2, 18.6], el: [
    ["z", 0.2, 13.6, 2.8, 2.6, "Naht?"],
    ["p", 2, -0.6, "S"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.6, 15.6, "A"], ["p", 4.4, 15.2, "L"], ["p", 7.4, 15.6, "A"], ["p", 7.6, 12.2, "Z"],
    ["a", "auf", 2, -0.1, 3, 14.8, -0.5], ["a", "pass", 3.1, 14.8, 5.8, 10.3, -0.6]
  ]}
},
{
  id: "free-down-lesen", t: "Freeball und Downball lesen", p: "schwer", int: 2, min: [15, 20], sp: [8, 14], n: 1,
  th: ["konter", "abwehr", "block", "kopf"],
  kurz: "Trainer spielt Freeball, Downball oder Angriff. Das Team ruft früh und stellt sich richtig hin.",
  ziel: "Früh erkennen, ob der Gegner angreifen kann, und richtig umstellen. Leichte Bälle sicher verwerten.",
  ablauf: [
    "Team A steht in der Abwehr-Grundstellung, 6 Spieler.",
    "Trainer auf der Gegnerseite spielt nach Wahl: Freeball (leichter Ball), Downball (Schlag aus dem Stand) oder Angriff vom Kasten.",
    "Team A ruft so früh wie möglich „Free!“ oder „Down!“ und stellt sich um.",
    "Free: Blocker lösen sich bis zur 3-m-Linie, Zuspieler läuft zum Netz, alle in Annahmeformation.",
    "Down: Blocker bleiben am Netz ohne Sprung, Abwehr etwas tiefer.",
    "Danach spielt Team A den Angriff zu Ende."
  ],
  wertung: [
    ["+1", "Richtig gerufen, Ball sauber zum Zuspieler und Angriff im Feld."],
    ["−1", "Fehler oder kein Angriff möglich."]
  ],
  punkte: [
    "Rufen in dem Moment, in dem klar ist: Der Gegner kann nicht angreifen.",
    "Bei Free sofort weg vom Netz, sonst nimmt man den Ball im Stehen.",
    "Zuspieler läuft bei Free auch aus dem Hinterfeld sofort vor."
  ],
  fehler: [
    ["Keiner ruft, alle bleiben stehen.", "Eine Person bestimmen, die zuerst ruft. Alle anderen wiederholen."],
    ["Blocker bleiben bei Freeball am Netz.", "Freeball heisst: alle weg vom Netz, wie bei der Annahme."]
  ],
  leichter: "Trainer sagt vorher an, welche Art Ball kommt.",
  schwerer: "Ein Gegnerteam spielt echte dritte Bälle statt des Trainers.",
  material: "Kasten, Ballwagen.",
  coach: "„Free“ oder „Down“ laut verlangen. Wer nicht ruft, macht 3 Liegestütze.",
  sk: { v: [5.5, 18.6], el: [
    ["p", 4.5, 7.4, "T"],
    ["p", 1.5, 9.7, "A"], ["p", 4.5, 9.7, "M"], ["p", 7.5, 9.7, "D"],
    ["p", 1.6, 15.5, "L"], ["p", 4.5, 16.4, "A"], ["p", 7.8, 15.4, "Z"],
    ["a", "lauf", 1.5, 10.2, 1.5, 12.4], ["a", "lauf", 4.5, 10.2, 4.5, 12], ["a", "lauf", 7.6, 14.9, 6.2, 10.6, 0.3],
    ["a", "wurf", 4.5, 7.9, 4.5, 14.2, 1],
    ["t", 3, 13.6, "Free: weg vom Netz"]
  ]}
},
{
  id: "doppelpunkt-wash", t: "Doppelpunkt-Spiel", p: "schwer", int: 3, min: [20, 25], sp: [12, 14], n: 1,
  th: ["sideout", "konter", "eigenfehler"],
  kurz: "Ein Punkt zählt nur, wenn ein Team zwei Ballwechsel nacheinander gewinnt: Sideout und den Freeball danach.",
  ziel: "Nicht nur einzelne Bälle gewinnen, sondern Serien. Nach dem Sideout sofort umschalten.",
  ablauf: [
    "Ballwechsel 1: Team B schlägt auf, Team A muss den Sideout machen.",
    "Ballwechsel 2: Direkt danach wirft der Trainer Team B einen Freeball. Team A muss jetzt verteidigen und kontern.",
    "Gewinnt ein Team beide Ballwechsel, bekommt es einen grossen Punkt. Bei 1:1 gibt es keinen Punkt.",
    "Nach jedem grossen Punkt rotiert das Team, das ihn gewonnen hat. Wer zuerst 5 grosse Punkte hat, gewinnt. Dann Rollen tauschen."
  ],
  wertung: [
    ["1 grosser Punkt", "Beide Ballwechsel gewonnen."],
    ["0", "Je ein Ballwechsel pro Team."]
  ],
  punkte: [
    "Nach dem Sideout nicht jubeln, sondern laut „Nächster!“ rufen.",
    "Den Freeball des Gegners als Angriff erwarten: Block steht schnell.",
    "Eigenfehler zerstören jede Serie. Lieber sicher als spektakulär."
  ],
  fehler: [
    ["Nach dem gewonnenen Sideout fällt die Spannung ab.", "Trainer wirft den Freeball sofort, ohne Pause."]
  ],
  leichter: "Der Freeball geht etwas langsamer und höher.",
  schwerer: "Statt Freeball ein schwieriger Downball. Ein grosser Punkt zählt nur ohne Eigenfehler.",
  material: "Bälle beim Trainer an der Seitenlinie, Leibchen, Punktetafel.",
  coach: "Freeball sofort nach dem Ballwechsel werfen, keine Pause dazwischen.",
  sk: { v: [-1.2, 18.6], el: [
    ["p", 6, -0.6, "S"], ["p", 10, 4.5, "T"],
    ["p", 1.5, 3.5, "G"], ["p", 4.5, 3.5, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.6, 15.4, "A"], ["p", 4.5, 15, "L"], ["p", 7.4, 15.4, "A"], ["p", 7.6, 12, "Z"], ["p", 4, 10.4, "M"], ["p", 8.4, 10.6, "D"],
    ["a", "auf", 6, -0.1, 4.6, 14.4, 0.6], ["a", "wurf", 9.6, 4.6, 5.4, 4.2, -0.6],
    ["t", 4.5, 17.6, "1. Sideout Team A"], ["t", 7.4, 6.2, "2. Freeball an B"]
  ]}
},
{
  id: "mitte-tempo", t: "Schneller Mittelangriff aus guter Annahme", p: "schwer", int: 2, min: [15, 20], sp: [6, 12], n: 1,
  th: ["angriff", "zuspiel", "sideout"],
  kurz: "Bei guter Annahme geht der Ball schnell in die Mitte, bei schlechter hoch nach aussen.",
  ziel: "Mitte als echte Option aufbauen, damit der gegnerische Block nicht nur auf aussen wartet.",
  ablauf: [
    "Trainer schlägt oder wirft über das Netz auf 2 bis 3 Annehmer.",
    "Annahme 2 oder 3: Zuspieler spielt schnell auf die Mitte. Annahme 1: hoch nach aussen.",
    "Die Mitte startet den Anlauf, sobald der Ball die Annahme verlässt, und springt vor dem Zuspiel ab.",
    "Gegenseite: 1 bis 3 Blocker. Nach 6 Bällen wechselt der Mittelangreifer."
  ],
  punkte: [
    "Mitte: früh im Anlauf, Schlagarm schon oben, den Ball direkt aus der Hand des Zuspielers treffen.",
    "Zuspieler: Kontaktpunkt über der Stirn, jedes Zuspiel sieht gleich aus.",
    "Annahme: hoch genug und 1 bis 2 m vom Netz."
  ],
  fehler: [
    ["Mitte kommt zu spät und trifft den Ball unter Kopfhöhe.", "Anlauf beginnen, sobald der Ball die Annahme verlässt."],
    ["Zuspieler versucht die Mitte auch aus schlechter Annahme.", "Klare Regel: Annahme 1 heisst hoch nach aussen."]
  ],
  leichter: "Trainer wirft den Ball direkt zum Zuspieler, ohne Annahme.",
  schwerer: "Mitte wählt frei zwischen vor und hinter dem Zuspieler, der Block muss lesen.",
  material: "Ballwagen.",
  coach: "Regel ansagen: nur aus 2er- oder 3er-Annahme in die Mitte.",
  sk: { v: [3, 18.2], el: [
    ["p", 7.6, 4.2, "T"], ["p", 4, 8.3, "B"], ["p", 6, 8.3, "B"],
    ["p", 2, 15, "A"], ["p", 4.5, 15.5, "L"], ["p", 7, 15, "A"],
    ["p", 6, 9.9, "Z"], ["p", 4, 12.8, "M"],
    ["a", "wurf", 7.4, 4.6, 4.9, 14.8, -0.6], ["a", "pass", 4.6, 15, 5.8, 10.4, 0.4],
    ["a", "lauf", 4, 12.3, 4.8, 10.6], ["a", "zsp", 5.8, 9.8, 5, 9.9, -0.3], ["a", "ang", 4.9, 9.8, 3, 4]
  ]}
},
{
  id: "satzende", t: "Satzende ab 20:20", p: "spiel", int: 3, min: [15, 25], sp: [12, 14], n: 1,
  th: ["kopf", "eigenfehler", "sideout"],
  kurz: "6 gegen 6, jeder Satz startet bei 20:20. 3 bis 4 Satzenden hintereinander.",
  ziel: "In engen Momenten ruhig bleiben, einfache Lösungen spielen, Eigenfehler vermeiden.",
  ablauf: [
    "Satz startet bei 20:20 und geht bis 25, mit 2 Punkten Vorsprung.",
    "Danach sofort das nächste Satzende. Abwechselnd beginnt ein anderes Team mit Aufschlag.",
    "Bei 23 nimmt das Team, das zurückliegt, ein Timeout von 20 Sekunden mit genau einem Satz als Plan."
  ],
  wertung: [
    ["1", "Pro gewonnenem Satzende."]
  ],
  punkte: [
    "Abmachung vor dem Start: Wie schlagen wir ab 23 auf? Sicher ins Feld mit Ziel.",
    "Einfache Lösung ansagen: „Hoch nach aussen“ oder „Tief in die 1“.",
    "Nach einem Fehler sofort abhaken, Blick zum nächsten Ball."
  ],
  fehler: [
    ["Aufschlagfehler in der heissen Phase.", "Vorher abmachen, wie das Team ab 23 aufschlägt."],
    ["Timeout wird zur Diskussion.", "Captain sagt einen Satz, dann zurück aufs Feld."]
  ],
  leichter: "Start bei 15:15.",
  schwerer: "Das schwächere Team startet mit 20:22 im Rückstand.",
  material: "Leibchen, Punktetafel.",
  coach: "Bei 23 ein kurzes Timeout mit genau einem Satz durchspielen.",
  sk: { v: [-0.5, 18.6], el: [
    ["p", 1.5, 3, "G"], ["p", 4.5, 3, "G"], ["p", 7.5, 3, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.5, 10.2, "X"], ["p", 4.5, 10.2, "X"], ["p", 7.5, 10.2, "X"], ["p", 1.5, 15, "X"], ["p", 4.5, 15, "X"], ["p", 7.5, 15, "X"],
    ["t", 4.5, 13, "Start 20:20"]
  ]}
},
{
  id: "hinterfeld-doppelt", t: "6 gegen 6: Hinterfeld zählt doppelt", p: "spiel", int: 3, min: [15, 25], sp: [12, 14], n: 1,
  th: ["angriff", "schwierig", "rotation"],
  kurz: "Normales Spiel, aber ein Punkt durch einen Hinterfeldangriff zählt 2.",
  ziel: "Den Hinterfeldangriff ins echte Spiel bringen, damit er im Ernstfall eine Waffe ist.",
  ablauf: [
    "Normaler Satz bis 25.",
    "Ein Punkt durch einen Hinterfeldangriff zählt 2 (Absprung hinter der 3-m-Linie).",
    "Pro Rotation muss jedes Team mindestens einmal den Hinterfeldangriff spielen."
  ],
  wertung: [
    ["+2", "Punkt durch Hinterfeldangriff."],
    ["+1", "Jeder andere Punkt."]
  ],
  punkte: [
    "Hinterfeldspieler ruft laut, dass er bereit ist („Pipe!“).",
    "Zuspieler nutzt das bewusst bei 2er-Annahme, wenn die Mitte gebunden ist.",
    "Absprung hinter der Linie, Schlag in die Tiefe."
  ],
  fehler: [
    ["Hinterfeld wird nie angespielt.", "Pflicht: einmal pro Rotation, sonst Punkt für den Gegner."]
  ],
  leichter: "Gegner blockt gegen Hinterfeldangriffe nur mit einem Spieler.",
  schwerer: "Vorderfeldangriff aussen nur aus einer 1er-Annahme erlaubt.",
  material: "Leibchen, Punktetafel.",
  coach: "Absprung kontrollieren. Fuss auf der Linie heisst Fehler.",
  sk: { v: [-0.5, 18.6], el: [
    ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"], ["p", 1.5, 3, "G"], ["p", 4.5, 3, "G"], ["p", 7.5, 3, "G"],
    ["p", 1.2, 10.6, "A"], ["p", 3, 10.2, "M"], ["p", 6.2, 9.9, "Z"], ["p", 1.6, 15.5, "L"], ["p", 4.5, 16.4, "A"], ["p", 7.6, 15, "D"],
    ["a", "lauf", 4.5, 15.9, 4.5, 12.9], ["a", "zsp", 6, 10.1, 4.6, 12.4, -0.8], ["a", "ang", 4.5, 12.2, 3.4, 1.8],
    ["t", 6.2, 13.4, "Pipe zählt 2"]
  ]}
},
{
  id: "rotations-check", t: "Rotations-Check", p: "spiel", int: 3, min: [20, 25], sp: [12, 14], n: 1,
  th: ["rotation", "sideout", "konter"],
  kurz: "Beide Teams spielen alle 6 Rotationen mit je 6 Ballwechseln. Die Bilanz zeigt, wo es hakt.",
  ziel: "Schwache Rotationen finden und gleichzeitig jede Aufstellung einmal sauber durchspielen.",
  ablauf: [
    "Beide Teams starten in Rotation 1 (Zuspieler auf Position 1).",
    "Pro Rotation 6 Ballwechsel: abwechselnd schlägt Team A und Team B auf.",
    "Nach jeder Rotation die Bilanz notieren, zum Beispiel „Rotation 1: +2“. Dann rotieren beide Teams.",
    "Nach 6 Rotationen steht fest, welche Rotation Punkte kostet. Diese danach mit „Problem-Rotation knacken“ üben."
  ],
  punkte: [
    "Vor jeder Rotation 10 Sekunden: Annahmeformation und Laufweg des Zuspielers klären.",
    "Wer pausiert, führt die Liste.",
    "Die Bilanz ist ein Hinweis, kein Beweis. Erst mehrere Trainings zeigen ein Muster."
  ],
  fehler: [
    ["Teams stehen nach dem Rotieren falsch.", "Vor jeder Rotation laut durchzählen: Wer steht vor wem, wer neben wem?"]
  ],
  leichter: "Nur 4 Ballwechsel pro Rotation.",
  schwerer: "10 Ballwechsel pro Rotation, nur gewonnene Sideouts zählen.",
  material: "Zettel oder Handy für die Bilanz, Leibchen.",
  coach: "Bilanz pro Rotation in eine Notiz schreiben und nach dem Training in die Gruppe schicken.",
  sk: { v: [8.2, 18.6], el: [
    ["p", 1.5, 10.8, "4"], ["p", 4.5, 10.8, "3"], ["p", 7.5, 10.8, "2"], ["p", 1.5, 15.5, "5"], ["p", 4.5, 15.5, "6"], ["p", 7.5, 15.5, "1"],
    ["a", "lauf", 7.5, 11.5, 7.5, 14.8], ["a", "lauf", 6.8, 15.5, 5.2, 15.5], ["a", "lauf", 3.8, 15.5, 2.2, 15.5],
    ["a", "lauf", 1.5, 14.8, 1.5, 11.5], ["a", "lauf", 2.2, 10.8, 3.8, 10.8], ["a", "lauf", 5.2, 10.8, 6.8, 10.8],
    ["t", 4.5, 13.3, "Positionen 1 bis 6, rotiert wird"], ["t", 4.5, 13.9, "im Uhrzeigersinn"]
  ]}
},
{
  id: "cooldown-schulter-huefte", t: "Cooldown Schulter und Hüfte", p: "cool", int: 1, min: [7, 10], sp: [2, 20], n: 0,
  th: ["koerper"],
  kurz: "Locker auslaufen, dann ruhige Dehnungen für Brust, Schulter, Hüfte und Gesäss.",
  ziel: "Runterfahren und Schulter und Hüfte nach vielen Sprüngen und Schlägen lockern.",
  ablauf: [
    "2 Minuten locker traben oder gehen.",
    "Dann die Stationen gemeinsam im Kreis, ruhig atmen.",
    "Zum Schluss kurz das Training besprechen."
  ],
  st: [
    ["Brustdehnung an der Wand", "30 s pro Seite", "Unterarm an die Wand, Oberkörper langsam wegdrehen."],
    ["Schulter in Seitlage", "30 s pro Seite", "Auf der Seite liegen, unterer Arm 90 Grad gebeugt, Hand sanft Richtung Boden drücken. Nur leichtes Ziehen."],
    ["Hüftbeuger im Kniestand", "30 s pro Seite", "Becken nach vorne schieben, Gesäss anspannen."],
    ["Taube", "30 s pro Seite", "Vorderes Bein angewinkelt vor dem Körper, Oberkörper langsam nach vorne."],
    ["Kindhaltung", "1 Min", "Langsam ausatmen, Schultern sinken lassen."]
  ],
  punkte: [
    "Nur leichtes Ziehen, kein Schmerz.",
    "Position halten, nicht wippen.",
    "Langsam ausatmen."
  ],
  fehler: [
    ["Wippen in der Dehnung.", "Position halten und ausatmen."]
  ],
  leichter: "Nur 3 Stationen.",
  schwerer: "45 s pro Seite.",
  material: "Matten, Wand.",
  coach: "Ruhe in die Halle bringen: wenig reden, langsam atmen."
},
// ---------------- PAKET 3 (11.12.2026) ----------------
{
  id: "reaktionsstarts", t: "Reaktionsstarts mit fallendem Ball", p: "hk", int: 2, min: [5, 8], sp: [2, 20], n: 0,
  th: ["athletik", "spass"],
  kurz: "Partner lässt einen Ball fallen, der andere sprintet los und fängt ihn, bevor er zweimal aufspringt.",
  ziel: "Puls hoch, erster Schritt explosiv, Reaktion wie in der Abwehr.",
  ablauf: [
    "Paare. Spieler 1 hält einen Ball mit gestrecktem Arm auf Schulterhöhe.",
    "Spieler 2 steht 3 m entfernt in Abwehrstellung.",
    "Spieler 1 lässt den Ball ohne Vorwarnung fallen. Spieler 2 sprintet los und fängt ihn nach dem ersten Aufprall.",
    "Nach jedem Treffer einen halben Meter mehr Abstand. 6 Versuche, dann Wechsel."
  ],
  punkte: [
    "Tiefe Grundstellung, Gewicht auf den Fussballen.",
    "Erster Schritt kurz und explosiv.",
    "Augen auf die Hand des Partners."
  ],
  fehler: [
    ["Start aus aufrechter Haltung.", "Tiefer stehen, Hände vor dem Körper."],
    ["Riesiger erster Schritt, dann stolpern.", "Kurzer erster Schritt, dann schneller werden."]
  ],
  leichter: "Kleinerer Abstand.",
  schwerer: "Zwei Partner mit je einem Ball, nur einer lässt fallen. Oder Start mit dem Rücken zum Partner auf Zuruf.",
  material: "1 Ball pro Paar.",
  coach: "Nach jedem Treffer einen halben Meter mehr Abstand.",
  sk: { f: 0, v: [7, 14.5], el: [
    ["p", 2.5, 8.5, "1"], ["p", 2.5, 12.6, "2"], ["a", "lauf", 2.5, 12, 2.5, 9.3],
    ["p", 7, 8.5, "1"], ["p", 7, 12.6, "2"], ["a", "lauf", 7, 12, 7, 9.3],
    ["t", 4.75, 8.1, "lässt Ball fallen"], ["t", 4.75, 13.9, "3 m, dann mehr"]
  ]}
},
{
  id: "hueft-rumpf-band", t: "Hüfte und Rumpf mit Miniband", p: "mobi", int: 1, min: [8, 10], sp: [2, 20], n: 0,
  th: ["koerper", "athletik"],
  kurz: "6 Übungen mit Miniband und Matte: Gesäss und Rumpf wach machen.",
  ziel: "Gesäss und Rumpf aktivieren für Absprung, Landung und tiefe Abwehr.",
  ablauf: [
    "Alle gleichzeitig, einer zählt vor.",
    "Langsam und sauber, zwischen den Übungen kurz lockern."
  ],
  st: [
    ["Seitliches Gehen mit Band", "2 x 10 Schritte pro Seite", "Band über den Knien, Knie nach aussen drücken, Hüfte tief."],
    ["Beckenheben mit Band", "12", "Fersen nah am Gesäss, oben 2 s halten, Knie nach aussen."],
    ["Toter Käfer", "8 pro Seite", "Rücken bleibt am Boden, Arm und gegenüberliegendes Bein langsam strecken."],
    ["Vierfüssler Arm und Bein", "8 pro Seite", "Becken ruhig, Arm und Bein lang machen, 2 s halten."],
    ["Pallof Press mit Band", "10 pro Seite", "Band seitlich am Netzpfosten, Arme nach vorne strecken, Rumpf dreht nicht mit."],
    ["Seitlicher Ausfallschritt mit Band", "6 pro Seite", "Knie über dem Fuss, Gesäss nach hinten."]
  ],
  punkte: [
    "Langsam: Die Spannung zählt, nicht das Tempo.",
    "Rumpf bleibt ruhig.",
    "Knie zeigen nach aussen, nicht nach innen."
  ],
  fehler: [
    ["Hohlkreuz beim Toten Käfer.", "Bewegung kleiner machen, unteren Rücken in den Boden drücken."]
  ],
  leichter: "Ohne Band, weniger Wiederholungen.",
  schwerer: "Stärkeres Band, oben beim Beckenheben 5 s halten.",
  material: "Minibänder, ein langes Band, Matten.",
  coach: "Einer zählt vor. Knie nach aussen, Rumpf ruhig."
},
{
  id: "butterfly", t: "Aufschlag-Annahme-Kreisel", p: "spez", int: 1, min: [10, 15], sp: [4, 14], n: 1,
  th: ["aufschlag", "annahme"],
  kurz: "Aufschlagen, annehmen, fangen, dann folgt jeder seinem Ball auf die nächste Rolle. Läuft auf beiden Seiten.",
  ziel: "Viele Aufschläge und Annahmen in kurzer Zeit, mit Bewegung zwischen den Rollen.",
  ablauf: [
    "Auf jeder Seite: Aufschläger hinter der Grundlinie, ein Annehmer im Feld, ein Fänger am Netz als Ziel.",
    "Aufschlag auf die andere Seite, der Annehmer passt zum Fänger, der fängt.",
    "Jeder folgt seinem Ball: Der Aufschläger geht aussen um den Netzpfosten und wird Annehmer auf der anderen Seite. Der Annehmer wird Fänger. Der Fänger nimmt den Ball und stellt sich bei den Aufschlägern an.",
    "Beide Seiten laufen gleichzeitig. Zählt die guten Annahmen (Fänger macht höchstens 1 Schritt)."
  ],
  punkte: [
    "Aussen herum laufen, nie unter dem Netz durch, solange Bälle fliegen.",
    "Annehmer steht bereit, bevor der Aufschläger den Ball hochwirft.",
    "Aufschlag mit Ziel, nicht nur ins Feld."
  ],
  fehler: [
    ["Chaos beim Wechsel.", "Langsam beginnen: erst 2 Runden ohne Tempo, nur Laufwege."],
    ["Annehmer ist noch nicht bereit.", "Aufschläger wartet auf ein Handzeichen des Annehmers."]
  ],
  leichter: "Aufschlag aus der Feldmitte.",
  schwerer: "Annahme auf Wertung 0 bis 3, Gruppe mit dem besten Schnitt gewinnt.",
  material: "4 bis 6 Bälle.",
  coach: "Aussen um den Pfosten laufen, nie unter dem Netz durch.",
  sk: { v: [-1.2, 19.4], el: [
    ["p", 2, 18.9, "S"], ["p", 2.4, 3.6, "X"], ["p", 5.6, 8, "F"],
    ["a", "auf", 2.2, 18.4, 2.5, 4.1, -0.5], ["a", "pass", 2.7, 3.8, 5.3, 7.6, 0.6],
    ["a", "lauf", 2.6, 18.8, 9.8, 9.6, 0.5], ["t", 7.4, 15.6, "S geht aussen herum"], ["t", 7.4, 16.2, "und nimmt drüben an"],
    ["t", 6.6, 2.2, "Annehmer wird Fänger,"], ["t", 6.6, 2.8, "Fänger schlägt auf"]
  ]}
},
{
  id: "zuspiel-dreieck", t: "Zuspiel-Dreieck mit Nachlaufen", p: "spez", int: 1, min: [8, 10], sp: [3, 15], n: 0,
  th: ["zuspiel"],
  kurz: "Oberes Zuspiel im Dreieck, danach läuft man dem Ball hinterher auf die nächste Ecke.",
  ziel: "Oberes Zuspiel aufwärmen, dabei zum Ball laufen und sich zum Ziel drehen.",
  ablauf: [
    "Dreier- oder Vierergruppen stehen im Dreieck, 4 bis 5 m Abstand.",
    "Oberes Zuspiel zur nächsten Ecke, danach läuft man dem Ball hinterher.",
    "Bei 4 Spielern steht auf einer Ecke einer mehr.",
    "Nach 2 Minuten Richtung wechseln. Dann: erst ein Ball zu sich selbst, dann weiter."
  ],
  punkte: [
    "Zuerst zum Ball laufen, stehen, dann spielen.",
    "Körper zum Ziel drehen, bevor der Ball kommt.",
    "Ball über der Stirn treffen, Daumen zeigen nach hinten."
  ],
  fehler: [
    ["Zuspiel im Laufen.", "Einen Schritt früher da sein, Füsse stehen beim Kontakt."]
  ],
  leichter: "Ohne Nachlaufen.",
  schwerer: "Jeder Ball muss rückwärts (über Kopf) weitergespielt werden.",
  material: "1 Ball pro Gruppe.",
  coach: "Nach 2 Minuten Richtung wechseln.",
  sk: { f: 0, v: [7.5, 15], el: [
    ["p", 4.5, 8.6, "X"], ["p", 1.6, 13.6, "X"], ["p", 7.4, 13.6, "X"],
    ["a", "zsp", 4.3, 9, 1.8, 13.1, -0.8], ["a", "zsp", 2.2, 13.7, 6.8, 13.7, -0.8], ["a", "zsp", 7.2, 13.1, 4.7, 9, -0.8],
    ["a", "lauf", 4.9, 8.4, 7.4, 12.8, 0.6], ["t", 4.5, 12.2, "nach dem Zuspiel"], ["t", 4.5, 12.7, "hinterherlaufen"]
  ]}
},
{
  id: "zuspieler-laufweg", t: "Laufweg des Zuspielers aus dem Hinterfeld", p: "vorb", int: 1, min: [10, 12], sp: [3, 8], n: 1,
  th: ["zuspiel", "rotation"],
  kurz: "Zuspieler startet hinten, läuft mit dem Aufschlag zur Zielzone und stellt hoch nach aussen.",
  ziel: "Schnell und ohne Aufstellungsfehler zum Netz kommen und dort sauber zuspielen.",
  ablauf: [
    "Zuspieler startet auf Position 1 in seiner Annahmeposition. Ein Annehmer steht auf 6, ein Fänger auf Position 4.",
    "Trainer schlägt von der anderen Seite auf den Annehmer. Mit dem Schlag startet der Zuspieler zur Zielzone.",
    "Annahme zum Zuspieler, Zuspieler stellt hoch auf Position 4 zum Fänger.",
    "8 Bälle pro Startposition, dann Start auf 6 und auf 5."
  ],
  punkte: [
    "Erst beim Aufschlag losgehen, vorher stehen wie in der Aufstellung.",
    "Kürzester Weg: zuerst Richtung Netz, dann seitlich.",
    "Ankommen, stehen, Körper zur Position 4 gedreht, dann spielen."
  ],
  fehler: [
    ["Zuspieler läuft zu früh los.", "Erst beim Aufschlag starten, sonst ist es ein Aufstellungsfehler."],
    ["Zuspieler kommt spät und spielt im Laufen.", "Weg ohne Ball 5 Mal laufen, dann mit Ball."]
  ],
  leichter: "Ball wird direkt in die Zielzone geworfen.",
  schwerer: "Annahmen absichtlich ungenau, Zuspieler entscheidet zwischen 4, Mitte und 2.",
  material: "Ballwagen beim Trainer.",
  coach: "Startet der Zuspieler vor dem Schlag, Ball abbrechen und neu.",
  sk: { v: [3, 18.4], el: [
    ["z", 5.2, 9.2, 1.8, 1.3, "Ziel"],
    ["p", 4.5, 4.2, "T"], ["p", 4.5, 15.2, "A"], ["p", 7.8, 16.4, "Z"], ["p", 1.2, 10.4, "X"],
    ["a", "wurf", 4.5, 4.7, 4.5, 14.6, 0.6], ["a", "lauf", 7.7, 15.9, 6.4, 10.4, -0.3],
    ["a", "pass", 4.6, 14.7, 5.8, 10.6, -0.4], ["a", "zsp", 5.9, 9.8, 1.4, 10.1, 1.3]
  ]}
},
{
  id: "libero-zuspiel", t: "Zweites Zuspiel durch den Libero", p: "vorb", int: 1, min: [10, 15], sp: [4, 10], n: 1,
  th: ["zuspiel", "schwierig"],
  kurz: "Der Zuspieler wehrt ab, jetzt stellt der Libero oder ein anderer Hinterspieler den hohen Ball.",
  ziel: "Einen Plan B haben, wenn der Zuspieler den ersten Ball spielen muss.",
  ablauf: [
    "Trainer spielt den Ball auf den Zuspieler, der ihn hoch in die Feldmitte abwehrt.",
    "Libero (oder Aussen aus dem Hinterfeld) ruft „Ich!“ und stellt hoch auf Position 4 oder ins Hinterfeld.",
    "Der Angreifer schlägt. 6 Bälle, dann wechseln die Rollen.",
    "Regel: Spielt der Libero mit den Fingern aus der Vorderzone (vor der 3-m-Linie), darf der Ball nicht angegriffen werden, wenn er beim Schlag ganz über der Netzkante ist (FIVB-Regel 19.3.1.4). Vorne also im Bagger stellen, oder hinter der Linie mit den Fingern."
  ],
  punkte: [
    "Laut rufen, sobald klar ist: Der Zuspieler hat den ersten Ball.",
    "Hoch und 2 m vom Netz, lieber zu hoch als zu tief.",
    "Bagger-Zuspiel: Plattform zum Ziel drehen, Beine arbeiten."
  ],
  fehler: [
    ["Libero spielt vor der Linie mit den Fingern, der Angriff wird abgepfiffen.", "Vorne im Bagger stellen oder vor dem Spielen hinter die Linie gehen."],
    ["Keiner fühlt sich zuständig.", "Feste Regel: Hat der Zuspieler den ersten Ball, stellt der Libero."]
  ],
  leichter: "Trainer wirft den zweiten Ball direkt zum Libero.",
  schwerer: "Gegenseite mit Doppelblock, Libero entscheidet zwischen Position 4 und Hinterfeld.",
  material: "Ballwagen.",
  coach: "Auf die Regel achten: Finger nur hinter der 3-m-Linie.",
  sk: { v: [5, 18.4], el: [
    ["p", 5.5, 7.2, "T"], ["p", 6.2, 10.4, "Z"], ["p", 4.5, 16, "L"], ["p", 1.2, 12.4, "A"],
    ["a", "wurf", 5.6, 7.6, 6.1, 9.9, 0.3], ["a", "pass", 6.1, 10.9, 4.9, 13.1, 0.5],
    ["a", "lauf", 4.5, 15.5, 4.8, 13.8], ["a", "zsp", 4.7, 13.3, 1.3, 10.4, -1.2], ["a", "lauf", 1.2, 11.9, 1.3, 10.8],
    ["a", "ang", 1.4, 10.1, 3.6, 5.4],
    ["t", 6.4, 14.4, "Libero hinter 3 m"]
  ]}
},
{
  id: "aufschlag-belastung", t: "Aufschlag nach Belastung", p: "vorb", int: 2, min: [10, 12], sp: [4, 14], n: 1,
  th: ["aufschlag", "eigenfehler", "kopf"],
  kurz: "Erst Sprint oder Blocksprünge, dann sofort ein Aufschlag. Wie nach einem langen Ballwechsel.",
  ziel: "Sicher aufschlagen, auch wenn der Puls hoch ist.",
  ablauf: [
    "Belastung: Sprint von der Grundlinie zum Netz, 3 Blocksprünge, zurück.",
    "Direkt danach ein Aufschlag mit angesagtem Ziel.",
    "10 Durchgänge pro Spieler, 2 bis 3 Spieler laufen gleichzeitig.",
    "Wertung zählen, der Beste darf das nächste Mal das Ziel für alle bestimmen."
  ],
  wertung: [
    ["+2", "Angesagte Zone getroffen."],
    ["+1", "Im Feld."],
    ["−1", "Aufschlagfehler."]
  ],
  punkte: [
    "Nach der Belastung ein ruhiger Atemzug, dann das gewohnte Ritual.",
    "Zeit ist da: Im Spiel bleiben 8 Sekunden nach dem Pfiff.",
    "Ballwurf gleich wie immer, auch wenn die Beine müde sind."
  ],
  fehler: [
    ["Direkt aus dem Sprint ohne Ritual aufschlagen.", "Ein Atemzug, dann Ritual. Erst dann wird der Ball hochgeworfen."]
  ],
  leichter: "Nur Sprint, keine Blocksprünge.",
  schwerer: "Belastung verdoppeln, Aufschlag nur in Zone 1 oder 5 zählt.",
  material: "Viele Bälle, Hütchen für die Zonen.",
  coach: "Auf das Ritual achten: Erst atmen, dann Ballwurf.",
  sk: { v: [-0.8, 19.6], el: [
    ["z", 0, 0, 3, 3, "Zone 1"], ["z", 6, 0, 3, 3, "Zone 5"],
    ["p", 4.5, 19, "S"], ["a", "lauf", 4.2, 18.4, 4.2, 9.8], ["a", "lauf", 4.8, 9.8, 4.8, 18.4],
    ["t", 6.3, 10.6, "3 Blocksprünge"], ["a", "auf", 4.5, 18.5, 7.4, 1.6, 0.6]
  ]}
},
{
  id: "abwehr-shot-lob", t: "Abwehr gegen Shot und Lob", p: "schwer", int: 2, min: [15, 18], sp: [6, 12], n: 1,
  th: ["abwehr", "konter"],
  kurz: "Der Angreifer mischt harte Schläge, kurze Shots hinter den Block und Lobs in die Tiefe.",
  ziel: "Langsame Bälle früh erkennen und verwerten, statt sie fallen zu lassen.",
  ablauf: [
    "Angreifer auf der Gegnerseite bekommt den Ball vom Trainer zugespielt, oder der Trainer schlägt vom Kasten.",
    "Team A: 2 Blocker und 3 bis 4 Abwehrspieler.",
    "Vorher festlegen, wer für kurze Bälle hinter dem Block zuständig ist.",
    "Team A spielt jeden abgewehrten Ball als Konter zu Ende. Nach 8 Bällen Rollen tauschen."
  ],
  wertung: [
    ["+2", "Punkt im Konter."],
    ["+1", "Abwehr hoch und spielbar."],
    ["−1", "Ball fällt ohne Berührung."]
  ],
  punkte: [
    "Auf Arm und Hand des Angreifers schauen: Langsamer Arm heisst Shot.",
    "Gewicht vorne, damit der erste Schritt nach vorne schnell ist.",
    "Wer zuständig ist, ruft früh."
  ],
  fehler: [
    ["Alle stehen tief, kurze Bälle fallen hinter dem Block.", "Eine Person für kurze Bälle bestimmen."],
    ["Lob fällt zwischen zwei Abwehrspieler.", "Wer hinten steht, ruft und läuft rückwärts, der andere gibt frei."]
  ],
  leichter: "Angreifer kündigt die Art des Schlags vorher an.",
  schwerer: "Angreifer spielt aus vollem Anlauf, Shot und harter Schlag sehen gleich aus.",
  material: "Ballwagen, Kasten.",
  coach: "Zuständigkeit für kurze Bälle vor dem Start klären.",
  sk: { v: [5, 18.6], el: [
    ["z", 3.6, 10.6, 3.4, 2.2, "Shot-Zone"],
    ["p", 7.8, 7.4, "G"], ["p", 7.6, 9.6, "D"], ["p", 6.7, 9.6, "M"],
    ["p", 1.2, 12.4, "A"], ["p", 1.6, 15.6, "L"], ["p", 4.5, 16.6, "A"], ["p", 7.8, 15.2, "Z"],
    ["a", "ang", 7.6, 7.8, 5.6, 11.2, 0.6], ["a", "ang", 7.8, 7.8, 2.4, 17.4, -0.8],
    ["a", "lauf", 4.5, 16, 5.4, 12.4]
  ]}
},
{
  id: "naht-annahme", t: "Annahme auf der Naht", p: "vorb", int: 2, min: [10, 15], sp: [4, 10], n: 1,
  th: ["annahme", "sideout", "kopf"],
  kurz: "Aufschläger zielen zwischen zwei Annehmer. Wer annimmt, muss vorher laut rufen.",
  ziel: "Bälle zwischen zwei Annehmern klar verteilen, damit keiner fällt und keiner zusammenstösst.",
  ablauf: [
    "2 bis 3 Annehmer, Aufschläger zielen auf die Naht zwischen zwei Annehmern.",
    "Der Annehmer, der den Ball nimmt, ruft vor dem Kontakt „Meiner!“. Der andere öffnet und schaut zum Ball.",
    "Vorher abmachen: Bei Bällen genau dazwischen nimmt der, der den Ball vor sich hat, oder der Libero.",
    "Jede Annahme wird bewertet. Nach 10 Bällen wechseln."
  ],
  wertung: [
    ["0 bis 3", "Annahme wie üblich bewertet."],
    ["−1", "Zusätzlich, wenn niemand ruft oder beide zum Ball gehen."]
  ],
  punkte: [
    "Rufen vor dem Kontakt, nicht danach.",
    "Wer nicht annimmt, öffnet sich zum Ball und bleibt bereit.",
    "Abstand zwischen den Annehmern gleich halten."
  ],
  fehler: [
    ["Beide gehen zum Ball oder keiner.", "Abmachung vorher laut wiederholen lassen."]
  ],
  leichter: "Aufschlag aus der Feldmitte.",
  schwerer: "Aufschläger dürfen auch kurze Bälle auf die Naht vorne spielen.",
  material: "Ballwagen, eine Person bewertet.",
  coach: "Wer nicht ruft, bekommt minus 1, auch bei guter Annahme.",
  sk: { v: [-1.2, 18.4], el: [
    ["z", 3.6, 14.2, 1.8, 2, "Naht"],
    ["p", 4.5, -0.6, "S"], ["p", 2.5, 15.2, "A"], ["p", 6.6, 15.2, "L"], ["p", 6, 10, "X"],
    ["a", "auf", 4.5, -0.1, 4.5, 14.6, 0.5], ["t", 4.5, 17.4, "„Meiner!“ vor dem Kontakt"]
  ]}
},
{
  id: "block-abwehr-system", t: "Block und Abwehr abstimmen", p: "schwer", int: 2, min: [15, 20], sp: [8, 14], n: 1,
  th: ["block", "abwehr"],
  kurz: "Der Block macht die Linie oder die Diagonale zu, die Abwehr steht dort, wo der Block nicht ist.",
  ziel: "Block und Abwehr als Einheit: Jeder weiss, welchen Raum er verteidigt.",
  ablauf: [
    "Trainer stellt einem Angreifer auf der Gegnerseite zu.",
    "Vor jedem Ball sagt der Aussenblocker an: „Linie“ oder „Diago“.",
    "Der Block schliesst diese Richtung, die Abwehr stellt sich in den freien Bereich.",
    "Der Angreifer versucht den freien Raum zu treffen. 6 Bälle, dann Rotation."
  ],
  wertung: [
    ["+2", "Blockpunkt."],
    ["+1", "Abwehr hoch und spielbar."],
    ["−1", "Punkt für den Angreifer."]
  ],
  punkte: [
    "Aussenblocker: Hand aussen am Ball, damit die Linie zu ist.",
    "Abwehr sieht Block und Angreifer gleichzeitig.",
    "Vor jedem Ball laut ansagen, die Abwehr wiederholt."
  ],
  fehler: [
    ["Block und Abwehr stehen im gleichen Bereich.", "Ansage laut wiederholen lassen."],
    ["Block wandert mit dem Ball statt zum Angreifer.", "Blocker schauen nach dem Zuspiel auf den Angreifer."]
  ],
  leichter: "Angreifer schlägt aus dem Stand.",
  schwerer: "Angreifer wählt frei, der Block entscheidet erst nach dem Zuspiel.",
  material: "Ballwagen, Leibchen.",
  coach: "Vor jedem Ball: Ansage „Linie“ oder „Diago“, Abwehr wiederholt.",
  sk: { v: [5, 18.6], el: [
    ["z", 0.3, 12, 4.2, 5.8, "frei: Diago"],
    ["p", 6.2, 7.8, "T"], ["p", 8.1, 7.2, "G"], ["p", 8.2, 9.6, "D"], ["p", 7.3, 9.6, "M"],
    ["p", 1.4, 14, "A"], ["p", 2.6, 16.6, "L"], ["p", 7.8, 15.6, "Z"],
    ["a", "zsp", 6.2, 7.4, 7.9, 6.9, -0.4], ["a", "ang", 8, 7.6, 2.2, 15.4], ["t", 6.6, 10.9, "Block: Linie zu"]
  ]}
},
{
  id: "sprungzirkel", t: "Sprungzirkel in der Halle", p: "schwer", int: 3, min: [12, 18], sp: [2, 20], n: 1,
  th: ["athletik"],
  kurz: "6 Stationen mit wenigen, maximalen Sprüngen und vollen Pausen. Qualität vor Menge.",
  ziel: "Sprungkraft und Schnelligkeit trainieren, ohne die Beine zu zerstören.",
  ablauf: [
    "Nur nach gutem Aufwärmen. Je 2 bis 3 Spieler pro Station.",
    "Jede Wiederholung mit voller Kraft, zwischen den Serien 45 bis 60 s Pause.",
    "Abbrechen, sobald die Sprünge sichtbar flacher werden.",
    "Nicht am Tag vor einem Spiel."
  ],
  st: [
    ["Blocksprünge am Netz", "3 x 5", "Beidbeinig, Hände über das Netz, leise landen."],
    ["Angriffsanlauf mit Reichhöhe", "3 x 4", "Voller Anlauf, an Netzband oder Brett tippen. Volle Pause."],
    ["Seitliche Sprünge über die Bank", "3 x 6", "Kurzer Bodenkontakt, auf beiden Füssen."],
    ["Kastensprung", "3 x 4", "Auf einen weichen Kasten springen, weich landen, hinuntersteigen."],
    ["Ausfallschritt-Wechselsprung", "3 x 6", "Hinteres Knie kurz über dem Boden, Wechsel in der Luft."],
    ["Reaktionssprint 3 m", "4", "Aus der Abwehrstellung auf Zuruf starten."]
  ],
  punkte: [
    "Wenige Wiederholungen, jede mit voller Kraft.",
    "Volle Pausen, sonst wird es Ausdauertraining.",
    "Leise landen, Knie zeigen in Richtung Zehen."
  ],
  fehler: [
    ["Zu viele Wiederholungen, die Sprünge werden flach.", "Abbrechen, wenn die Höhe nachlässt."],
    ["Vom Kasten herunterspringen.", "Hinuntersteigen, das spart Belastung."]
  ],
  leichter: "Nur 2 Serien pro Station.",
  schwerer: "Anlaufsprung mit Ziel: Klebeband an der Wand als Marke.",
  material: "Bank, weicher Kasten, Netzband oder Kreide an der Wand.",
  coach: "Abbrechen, sobald die Sprünge flacher werden. Nicht am Tag vor dem Spiel."
},
{
  id: "zwei-gegen-zwei", t: "2 gegen 2 im Halbfeld", p: "spiel", int: 2, min: [15, 40], sp: [4, 16], n: 1,
  th: ["spass", "abwehr", "angriff", "schwierig"],
  kurz: "Feld längs geteilt, 2 gegen 2 mit drei Kontakten. Jeder macht alles.",
  ziel: "Maximal viele Kontakte, Lesen und Lösen von schwierigen Bällen. Ideal mit wenig Leuten.",
  ablauf: [
    "Feld längs teilen: pro Team 4,5 m breit und 9 m tief. Für mehr Erfolg das Feld bis 6 m verkürzen.",
    "2 gegen 2, Aufschlag von der Grundlinie, drei Kontakte.",
    "Sätze bis 15. Bei mehr Leuten: Sieger bleibt, Verlierer geht raus, das wartende Team kommt rein.",
    "Mit 2 Netzen: 4 Felder, 16 Spieler gleichzeitig."
  ],
  punkte: [
    "Annahme hoch in die Feldmitte, etwa 2 m vom Netz.",
    "Wer nicht annimmt, stellt zu.",
    "Shots und Lobs bewusst einsetzen, freie Stellen suchen."
  ],
  fehler: [
    ["Annahme zu nah ans Netz.", "Annahme bewusst in die Mitte des Feldes."],
    ["Beide warten auf den Ball.", "Abmachen, wer welche Seite nimmt."]
  ],
  leichter: "Feld kürzer, Aufschlag von unten.",
  schwerer: "Nur Angriff mit Sprung, Shots verboten.",
  material: "Seil, Band oder Hütchen zum Teilen des Felds.",
  coach: "Nach jedem Satz wechseln, damit alle gegeneinander spielen.",
  sk: { v: [-0.5, 18.6], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 1.2, 4, "X"], ["p", 3.3, 6.5, "X"], ["p", 5.7, 4, "X"], ["p", 7.8, 6.5, "X"],
    ["p", 1.2, 14, "X"], ["p", 3.3, 14, "X"], ["p", 5.7, 14, "X"], ["p", 7.8, 14, "X"],
    ["a", "pass", 1.3, 13.6, 2.4, 11.6, -0.4], ["a", "zsp", 2.4, 11.4, 3.3, 10.4, -0.4],
    ["t", 2.25, 18.4, "Feld 1"], ["t", 6.75, 18.4, "Feld 2"]
  ]}
},
{
  id: "koenigsfeld", t: "Königsfeld 3 gegen 3", p: "spiel", int: 2, min: [15, 25], sp: [9, 15], n: 1,
  th: ["spass", "konter"],
  kurz: "Nur im Königsfeld gibt es Punkte. Herausforderer bekommen einen Freeball und müssen den Ballwechsel gewinnen.",
  ziel: "Viel Spiel mit viel Druck, kurze Pausen, schnelles Umschalten.",
  ablauf: [
    "Eine Seite ist das Königsfeld. 3 oder mehr Teams à 3 Spieler.",
    "Der Trainer wirft dem Herausforderer einen Freeball zu. Der Ballwechsel wird gespielt.",
    "Gewinnt der Herausforderer, wechselt er ins Königsfeld. Gewinnt der König, bekommt er einen Punkt.",
    "Das nächste Team kommt als Herausforderer. Wer zuerst 7 Punkte hat, gewinnt."
  ],
  wertung: [
    ["+1", "Nur für das Team im Königsfeld, wenn es den Ballwechsel gewinnt."]
  ],
  punkte: [
    "Herausforderer: Freeball sicher zum Zuspieler, Angriff mit Plan.",
    "König: Block und Abwehr stehen, bevor der Freeball kommt.",
    "Wartende sammeln Bälle und stehen bereit."
  ],
  fehler: [
    ["Lange Pausen zwischen den Ballwechseln.", "Trainer wirft sofort, das nächste Team steht schon an der Linie."]
  ],
  leichter: "Feld auf die halbe Breite verkleinern.",
  schwerer: "Herausforderer müssen 2 Ballwechsel in Folge gewinnen.",
  material: "Ballwagen beim Trainer, Leibchen.",
  coach: "Sofort den nächsten Freeball werfen, keine Pausen.",
  sk: { v: [-0.5, 20], el: [
    ["t", 4.5, 1.2, "Königsfeld"],
    ["p", 2, 4, "X"], ["p", 7, 4, "X"], ["p", 4.5, 7.8, "X"],
    ["p", 2, 14, "X"], ["p", 7, 14, "X"], ["p", 4.5, 10.4, "X"],
    ["p", 10, 13, "T"], ["a", "wurf", 9.6, 13.2, 6.6, 14.6, 0.6],
    ["p", 2.5, 19.3, "X"], ["p", 3.5, 19.3, "X"], ["p", 4.5, 19.3, "X"], ["t", 7.3, 19.4, "Wartende"]
  ]}
},
{
  id: "rekord-ballwechsel", t: "Rekord-Ballwechsel", p: "spiel", int: 2, min: [10, 15], sp: [8, 14], n: 1,
  th: ["abwehr", "spass", "konter"],
  kurz: "Beide Teams spielen zusammen: drei Kontakte, kontrollierter Angriff auf die Abwehr. Wie lange hält der Ballwechsel?",
  ziel: "Abwehr, Zuspiel und kontrollierter Angriff in vielen Wiederholungen, mit gemeinsamem Ziel.",
  ablauf: [
    "6 gegen 6 oder kleiner. Jede Seite muss drei Kontakte spielen.",
    "Der Angriff ist kontrolliert: aus dem Stand oder halber Sprung, auf einen Abwehrspieler.",
    "Gezählt werden die Angriffe in Folge. Nach einem Fehler wirft der Trainer einen neuen Ball.",
    "Ziel: den Rekord des Teams brechen."
  ],
  punkte: [
    "Angriff auf einen Spieler, nicht ins Leere.",
    "Abwehr hoch, Zuspieler stellt sauber.",
    "Laut mitzählen."
  ],
  fehler: [
    ["Einer schlägt plötzlich voll.", "Regel: halbe Kraft, sonst zählt der Rekord nicht."]
  ],
  leichter: "Angriff nur als oberes Zuspiel über das Netz.",
  schwerer: "Ab 10 Angriffen in Folge mit Sprung und mehr Kraft.",
  material: "Ballwagen beim Trainer.",
  coach: "Laut mitzählen und den Rekord für das nächste Training notieren.",
  sk: { v: [-0.5, 18.6], el: [
    ["p", 1.5, 7.8, "X"], ["p", 4.5, 7.8, "X"], ["p", 7.5, 7.8, "X"], ["p", 1.5, 3.2, "X"], ["p", 4.5, 2.6, "X"], ["p", 7.5, 3.2, "X"],
    ["p", 1.5, 10.2, "X"], ["p", 4.5, 10.2, "X"], ["p", 7.5, 10.2, "X"], ["p", 1.5, 14.8, "X"], ["p", 4.5, 15.4, "X"], ["p", 7.5, 14.8, "X"],
    ["a", "ang", 1.6, 9.8, 4.3, 3.1], ["a", "pass", 4.6, 3.1, 4.6, 7.2, 0.6], ["a", "ang", 7.4, 8.2, 4.7, 14.9]
  ]}
},
{
  id: "pass-kreis", t: "Pass-Kreis zum Abschluss", p: "cool", int: 1, min: [5, 8], sp: [4, 20], n: 0,
  th: ["spass", "kopf"],
  kurz: "Alle im Kreis, den Ball ohne Fehler in der Luft halten. Wer spielt, ruft einen Namen.",
  ziel: "Locker ausklingen lassen und das Training gemeinsam beenden.",
  ablauf: [
    "Alle stehen im Kreis.",
    "Den Ball mit oberem oder unterem Zuspiel in der Luft halten. Wer spielt, ruft vorher einen Namen, dorthin geht der Ball.",
    "Ziel: 30 Kontakte ohne Fehler.",
    "Danach im Kreis kurz dehnen und eine Rückmeldung zum Training."
  ],
  punkte: [
    "Alles hoch und weich.",
    "Namen laut und früh rufen."
  ],
  fehler: [
    ["Zu harte Zuspiele.", "Es ist Abschluss: hoch und ruhig."]
  ],
  leichter: "Ziel 15 Kontakte.",
  schwerer: "Nur mit der schwächeren Technik (wer gut pritscht, baggert).",
  material: "1 Ball.",
  coach: "Am Schluss kurz sagen, was gut lief.",
  sk: { f: 0, v: [7, 16], el: [
    ["p", 4.5, 8, "X"], ["p", 7, 9, "X"], ["p", 8, 11.5, "X"], ["p", 7, 14, "X"], ["p", 4.5, 15, "X"], ["p", 2, 14, "X"], ["p", 1, 11.5, "X"], ["p", 2, 9, "X"],
    ["a", "zsp", 4.7, 8.4, 6.6, 13.6, -0.6], ["a", "zsp", 6.6, 14, 1.4, 11.6, -0.6],
    ["t", 4.5, 11.6, "Namen rufen"]
  ]}
},
// ---------------- PAKET 4 (11.12.2026) ----------------
{
  id: "netzball", t: "Netzball: werfen und fangen", p: "hk", int: 2, min: [6, 10], sp: [6, 16], n: 1,
  th: ["spass", "abwehr"],
  kurz: "Volleyball mit Fangen und Werfen: Wer den Ball fängt, spielt ihn mit einem Wurf weiter. Drei Kontakte pro Seite.",
  ziel: "Puls hoch, Laufwege und Raumaufteilung wie im Spiel, ohne technische Fehler.",
  ablauf: [
    "Zwei Teams, je 3 bis 6 Spieler, normales Feld.",
    "Der Ball wird gefangen und mit beiden Händen über dem Kopf weitergeworfen, wie beim Zuspiel.",
    "Drei Kontakte pro Seite, der dritte Wurf geht über das Netz. Mit dem Ball in der Hand nicht laufen.",
    "Runde 2: Der zweite Kontakt muss ein oberes Zuspiel sein, Runde 3: Angriff mit Schlag statt Wurf."
  ],
  punkte: [
    "Ball über der Stirn fangen, wie beim oberen Zuspiel.",
    "Nach jedem Wurf sofort wieder bereit stehen.",
    "Freie Stellen im gegnerischen Feld suchen."
  ],
  fehler: [
    ["Alle stehen und schauen.", "Wer den Ball nicht hat, bewegt sich in eine Anspielposition."]
  ],
  leichter: "Kleineres Feld.",
  schwerer: "Gefangen wird nur noch mit einer Hand.",
  material: "1 bis 2 Bälle.",
  coach: "Nach jeder Runde eine Regel dazu, damit es zum Volleyball wird.",
  sk: { v: [-0.5, 18.6], el: [
    ["p", 1.8, 4, "X"], ["p", 7.2, 4, "X"], ["p", 4.5, 7, "X"],
    ["p", 2, 14.5, "X"], ["p", 7, 14.5, "X"], ["p", 4.8, 11, "X"],
    ["a", "wurf", 2.2, 14.2, 4.5, 11.5, -0.4], ["a", "wurf", 5, 10.6, 6.6, 3.6, 0.5],
    ["t", 6.6, 12.2, "fangen, werfen"]
  ]}
},
{
  id: "lauf-abc", t: "Lauf-ABC an der Seitenlinie", p: "hk", int: 2, min: [5, 8], sp: [2, 20], n: 0,
  th: ["athletik", "koerper"],
  kurz: "Laufübungen über die Feldlänge: Fussgelenk, Knie, Sidesteps und kurze Sprints.",
  ziel: "Puls hoch, Füsse schnell, Gelenke vorbereiten.",
  ablauf: [
    "Alle stehen an der Grundlinie, jede Übung bis zur gegenüberliegenden Grundlinie, zurück locker joggen.",
    "In Wellen starten, 3 bis 4 Spieler nebeneinander."
  ],
  st: [
    ["Fussgelenksarbeit", "1 Länge", "Kurze, schnelle Schritte, Fersen berühren den Boden kaum."],
    ["Kniehebelauf", "1 Länge", "Knie bis Hüfthöhe, Oberkörper aufrecht, Arme mitnehmen."],
    ["Anfersen", "1 Länge", "Fersen zum Gesäss, kleine Schritte."],
    ["Sidesteps tief", "1 Länge", "Gesicht zum Netz, Hüfte tief, Füsse kreuzen nicht."],
    ["Kreuzschritt", "1 Länge", "Seitwärts mit Kreuzen vorne und hinten, Hüfte dreht mit."],
    ["Steigerungslauf", "2 Längen", "Langsam beginnen, auf den letzten 5 m schnell."]
  ],
  punkte: [
    "Auf den Fussballen laufen.",
    "Arme arbeiten mit.",
    "Erst sauber, dann schnell."
  ],
  fehler: [
    ["Alles wird zu schnell und unsauber.", "Lieber langsamer und dafür sauber."]
  ],
  leichter: "Halbe Länge.",
  schwerer: "Am Ende jeder Länge ein Blocksprung oder ein Sprint zurück.",
  material: "Keines.",
  coach: "In Wellen starten, nicht alle gleichzeitig."
},
{
  id: "partner-stabi", t: "Partner-Stabi mit Ball", p: "mobi", int: 2, min: [8, 10], sp: [2, 20], n: 0,
  th: ["koerper", "athletik"],
  kurz: "6 Übungen zu zweit mit einem Ball: Rumpf und Schultern unter Spannung.",
  ziel: "Rumpf und Schultern stabil machen, mit Ball und etwas Wettkampf.",
  ablauf: [
    "Paare mit einem Ball. Pro Übung 30 bis 40 s, dann 15 s Pause.",
    "Einer zählt die Zeit für alle."
  ],
  st: [
    ["Stütz mit Ballübergabe", "40 s", "Beide im Liegestütz gegenüber, Ball mit einer Hand übergeben, Hüfte bleibt ruhig."],
    ["Seitstütz und Ball werfen", "30 s pro Seite", "Im Seitstütz den Ball mit dem oberen Arm hin und her werfen."],
    ["Sit-up mit Wurf", "40 s", "Beim Hochkommen den Ball zum Partner werfen, er wirft zurück."],
    ["Rückenlage Ball über Kopf", "40 s", "Ball mit gestreckten Armen über dem Kopf halten, Beine und Arme leicht anheben."],
    ["Bauchlage Ball werfen", "30 s", "Auf dem Bauch, Oberkörper leicht angehoben, Ball beidhändig zum Partner werfen."],
    ["Kniestand Wurf und Fangen", "30 s", "Im Kniestand, Ball seitlich werfen, Rumpf stabil."]
  ],
  punkte: [
    "Rumpf fest, Hüfte bleibt in einer Linie.",
    "Ruhig weiteratmen.",
    "Lieber kürzer und sauber als lange und durchhängend."
  ],
  fehler: [
    ["Hüfte hängt im Stütz durch.", "Gesäss anspannen oder auf den Knien stützen."]
  ],
  leichter: "Stütz auf den Knien, kürzere Zeit.",
  schwerer: "Medizinball statt Volleyball, 50 s.",
  material: "1 Ball pro Paar, Matten.",
  coach: "Einer zählt die Zeit, alle arbeiten gleichzeitig."
},
{
  id: "anlauf-rhythmus", t: "Angriffsanlauf ohne Ball", p: "spez", int: 2, min: [6, 10], sp: [2, 16], n: 1,
  th: ["angriff", "athletik"],
  kurz: "Anlauf von der 3-m-Linie im richtigen Rhythmus, erst ohne Ball, dann mit Wurf.",
  ziel: "Sauberer, schneller Anlauf und hoher Absprung, bevor geschlagen wird.",
  ablauf: [
    "Alle stehen hinter der 3-m-Linie auf Position 4.",
    "Rechtshänder: links, rechts, links. Der erste Schritt klein, der zweite lang, der dritte schliesst. Linkshänder umgekehrt.",
    "Beide Arme schwingen beim langen Schritt weit nach hinten und beim Absprung nach oben.",
    "5 Anläufe ohne Ball, dann 5 mit einem Ball, der hoch über das Netz geworfen wird."
  ],
  punkte: [
    "Der letzte lange Schritt bringt die Geschwindigkeit.",
    "Absprung beidbeinig, Füsse leicht nach rechts gedreht (Rechtshänder).",
    "Nach oben springen, nicht ins Netz."
  ],
  fehler: [
    ["Anlauf mit vielen kleinen Schritten.", "Laut mitzählen: klein, lang, zu."],
    ["Arme hängen beim Absprung.", "Arme weit nach hinten schwingen, dann beide nach oben."]
  ],
  leichter: "Nur die letzten zwei Schritte.",
  schwerer: "Anlauf auf Position 2 und aus der Mitte, mit Wechsel des Winkels.",
  material: "Ein paar Bälle.",
  coach: "Laut mitzählen lassen: klein, lang, zu.",
  sk: { v: [5.5, 13.8], el: [
    ["l", 0, 12, 9, 12],
    ["p", 1.2, 12.8, "A"], ["a", "lauf", 1.4, 12.4, 2, 11.6], ["a", "lauf", 2, 11.6, 2.6, 10], ["a", "lauf", 2.6, 10, 2.8, 9.6],
    ["t", 3.8, 11.8, "1 klein (links)"], ["t", 4.3, 10.8, "2 lang (rechts)"], ["t", 4, 9.9, "3 zu (links)"],
    ["a", "ang", 2.8, 9.4, 4.8, 6.6]
  ]}
},
{
  id: "aufschlag-partner", t: "Aufschlag zu zweit über das Netz", p: "spez", int: 1, min: [8, 12], sp: [2, 20], n: 1,
  th: ["aufschlag", "annahme"],
  kurz: "Paare schlagen sich über das Netz auf. Start nah am Netz, nach 3 guten Aufschlägen einen Schritt zurück.",
  ziel: "Aufschlag aufwärmen, Ballwurf und Treffpunkt finden, gleichzeitig Annahme einspielen.",
  ablauf: [
    "Paare stehen sich über das Netz gegenüber, jeder etwa 4 m vom Netz.",
    "Aufschlag zum Partner, der nimmt im Bagger an und fängt den Ball.",
    "Nach 3 guten Aufschlägen geht der Aufschläger einen grossen Schritt zurück, bis zur Grundlinie.",
    "Wer an der Grundlinie ist, schlägt auf Zonen."
  ],
  punkte: [
    "Ballwurf immer gleich, vor der Schlagschulter.",
    "Arm schnell und gestreckt, fester Handballen.",
    "Annehmer: Plattform zum Partner drehen."
  ],
  fehler: [
    ["Gleich von der Grundlinie mit voller Kraft.", "Nah beginnen, erst Gefühl, dann Kraft."]
  ],
  leichter: "Länger nah am Netz bleiben.",
  schwerer: "Nach jedem Fehler einen Schritt nach vorne.",
  material: "1 Ball pro Paar.",
  coach: "Erst Gefühl, dann Kraft. Erst nach 3 guten Aufschlägen zurück.",
  sk: { v: [1, 18.4], el: [
    ["p", 2, 13, "S"], ["p", 2, 5, "X"], ["a", "auf", 2, 12.5, 2, 5.5, -0.5], ["a", "lauf", 1.2, 13.4, 1.2, 17.4],
    ["t", 3.5, 15.6, "zurück bis"], ["t", 3.5, 16.1, "zur Grundlinie"],
    ["p", 6.5, 13, "S"], ["p", 6.5, 5, "X"], ["a", "auf", 6.5, 12.5, 6.5, 5.5, 0.5]
  ]}
},
{
  id: "annahme-hart", t: "Annahme gegen harte Bälle", p: "vorb", int: 2, min: [10, 15], sp: [3, 10], n: 1,
  th: ["annahme", "sideout"],
  kurz: "Trainer schlägt von der anderen Seite hart wie ein Sprungaufschlag, 2 bis 3 Annehmer bringen den Ball ins Ziel.",
  ziel: "Harte Aufschläge kontrolliert annehmen, damit der Sideout auch gegen starke Aufschläger klappt.",
  ablauf: [
    "Trainer steht auf einem Kasten oder Stuhl in der Feldmitte der Gegnerseite und schlägt hart.",
    "2 bis 3 Annehmer, ein Fänger in der Zielzone.",
    "Erst auf den Körper, dann seitlich und vor die Füsse.",
    "Wertung 0 bis 3, 10 Bälle pro Gruppe."
  ],
  wertung: [
    ["3", "Ball im Ziel, alle Angriffsmöglichkeiten."],
    ["2", "Zuspieler muss 1 bis 2 Schritte gehen."],
    ["1", "Nur noch hoher Ball möglich."],
    ["0", "Fehler oder direkt zurück."]
  ],
  punkte: [
    "Weiter hinten stehen als bei Flatteraufschlägen.",
    "Arme nicht schwingen: Plattform hinhalten, Beine fangen den Ball ab.",
    "Lieber hoch in die Feldmitte als zu nah ans Netz."
  ],
  fehler: [
    ["Ball springt hart von den Armen weg.", "Arme ruhig halten, Schultern leicht nach vorne, Knie federn."],
    ["Annehmer weichen dem Ball aus.", "Vorher abmachen, wer den Ball auf den Körper nimmt."]
  ],
  leichter: "Trainer schlägt aus mehr Entfernung.",
  schwerer: "Echte Sprungaufschläge der besten Aufschläger.",
  material: "Kasten oder Stuhl, Ballwagen.",
  coach: "Bei harten Bällen gilt: hoch in die Mitte reicht.",
  sk: { v: [1.5, 18.4], el: [
    ["z", 5, 9.2, 2, 1.4, "Ziel"],
    ["p", 4.5, 4, "T"], ["p", 2, 15, "A"], ["p", 4.5, 15.5, "L"], ["p", 7, 15, "A"], ["p", 6, 9.9, "F"],
    ["a", "ang", 4.5, 4.5, 4.4, 15, -0.2], ["a", "pass", 4.6, 15, 5.8, 10.4, 0.4]
  ]}
},
{
  id: "ueberkopf-annahme", t: "Annahme mit oberem Zuspiel", p: "vorb", int: 1, min: [8, 12], sp: [3, 10], n: 1,
  th: ["annahme", "zuspiel"],
  kurz: "Hohe Flatteraufschläge mit den Fingern annehmen statt im Bagger.",
  ziel: "Hohe, nicht ganz harte Aufschläge genauer annehmen und Bälle über Schulterhöhe nicht mehr ausweichen.",
  ablauf: [
    "Aufschläger schlagen Flatteraufschläge auf Schulter- bis Kopfhöhe der Annehmer.",
    "Annehmer nehmen mit oberem Zuspiel an, Ziel ist der Zuspieler.",
    "Regel: Beim ersten Kontakt des Teams sind mehrere Berührungen erlaubt, wenn sie in einer Aktion passieren. Der Ball darf aber nicht gefangen oder geworfen werden (FIVB-Regeln 9.2.3.2 und 9.2.2).",
    "Erst nur obere Annahme, dann entscheidet der Annehmer selbst."
  ],
  punkte: [
    "Früh unter den Ball kommen, Hände hoch und fest.",
    "Finger hart machen, Ellenbogen zeigen leicht nach aussen.",
    "Bei harten Bällen lieber im Bagger."
  ],
  fehler: [
    ["Ball rutscht durch die Hände.", "Finger fester, Ball etwas früher vor der Stirn treffen."],
    ["Annahme mit den Fingern bei harten Bällen.", "Regel: Nur bei Bällen über der Schulter, die nicht hart sind."]
  ],
  leichter: "Ball wird von der 3-m-Linie der anderen Seite geworfen.",
  schwerer: "Gemischte Aufschläge, der Annehmer entscheidet zwischen Bagger und oben.",
  material: "Ballwagen.",
  coach: "Darauf achten, dass der Ball nicht kurz gehalten wird.",
  sk: { v: [-1.2, 18.4], el: [
    ["z", 5, 9.2, 2, 1.4, "Ziel"],
    ["p", 4.5, -0.6, "S"], ["p", 2.5, 14.2, "A"], ["p", 6.5, 14.2, "L"], ["p", 6, 9.9, "Z"],
    ["a", "auf", 4.5, -0.1, 2.6, 13.7, 0.4], ["a", "zsp", 2.7, 13.7, 5.6, 10.2, 0.5],
    ["t", 2.5, 15.6, "Ball über der Schulter:"], ["t", 2.5, 16.1, "oben annehmen"]
  ]}
},
{
  id: "hinterfeld-hochball", t: "Hoher Ball aus der Tiefe", p: "vorb", int: 2, min: [12, 15], sp: [4, 10], n: 1,
  th: ["schwierig", "zuspiel", "angriff"],
  kurz: "Der Zuspieler kommt nicht an den Ball: Ein Hinterspieler stellt aus der Tiefe hoch nach aussen, der Angreifer schlägt gegen den Block.",
  ziel: "Plan B für schlechte Annahmen: aus dem Hinterfeld einen hohen, angreifbaren Ball stellen.",
  ablauf: [
    "Trainer spielt den Ball ungenau ins Hinterfeld, weit weg vom Zuspieler.",
    "Der nächste Hinterspieler ruft und stellt hoch auf Position 4, im Bagger oder oben.",
    "Der Aussen schlägt gegen einen Block (Blocker oder Blockbrett) auf der Gegenseite.",
    "8 Bälle, dann Wechsel. Zählt, wie viele Bälle angreifbar sind."
  ],
  wertung: [
    ["+2", "Hoher Ball, Angreifer kann voll schlagen."],
    ["+1", "Angreifer spielt einen kontrollierten Shot."],
    ["−1", "Ball nicht angreifbar oder Fehler."]
  ],
  punkte: [
    "Hoch und 1 bis 2 m vom Netz, nie ans Netz.",
    "Den Körper zum Ziel drehen, bevor man spielt.",
    "Angreifer wartet etwas länger und läuft spät an."
  ],
  fehler: [
    ["Ball geht zu nah ans Netz.", "Ziel mit einem Hütchen 2 m vor dem Netz markieren."],
    ["Bagger ohne Beine, Ball zu kurz.", "Mit den Beinen spielen, Plattform zum Ziel."]
  ],
  leichter: "Trainer wirft den Ball sanft ins Hinterfeld.",
  schwerer: "Zwei Angreifer, der Stellende entscheidet zwischen Position 4 und Position 2.",
  material: "Ballwagen, Hütchen.",
  coach: "Hoch und weg vom Netz ist besser als schnell und genau.",
  sk: { v: [5, 18.6], el: [
    ["p", 4.5, 7.6, "T"], ["p", 2.5, 8.4, "B"], ["p", 6.2, 10, "Z"], ["p", 7, 16.3, "L"], ["p", 0.9, 11.6, "A"],
    ["a", "wurf", 4.7, 8, 7, 15.7, 0.4], ["a", "zsp", 6.8, 15.9, 1.4, 10.3, -0.9], ["a", "ang", 1.2, 10.1, 3.4, 6]
  ]}
},
{
  id: "blockout-tool", t: "Angriff gegen den Block: Blockout und Shot", p: "schwer", int: 3, min: [15, 20], sp: [6, 12], n: 1,
  th: ["angriff", "schwierig"],
  kurz: "Angreifer gegen Doppelblock: aussen an die Hände schlagen, Shot hinter den Block oder hoch in die Tiefe.",
  ziel: "Auch gegen einen guten Block punkten, statt geblockt zu werden oder ins Aus zu schlagen.",
  ablauf: [
    "Zuspieler stellt hoch auf Position 4. Auf der Gegenseite steht ein Doppelblock, dahinter 2 Abwehrspieler.",
    "Der Angreifer wählt: Blockout (Ball an die äussere Hand des Blocks, er springt ins Aus), Shot hinter den Block oder hoch in die tiefe Ecke.",
    "Jeder Angreifer 6 Bälle, dann Wechsel auf Position 2.",
    "Der Block schliesst die Diagonale, damit Blockout und Linie die Lösungen sind."
  ],
  wertung: [
    ["+2", "Punkt durch Blockout oder Shot."],
    ["+1", "Ball im Feld, Gegner muss hoch verteidigen."],
    ["−1", "Geblockt oder ins Aus ohne Blockberührung."]
  ],
  punkte: [
    "Blockout: die äussere Hand des Aussenblockers anvisieren, Handgelenk dreht nach aussen.",
    "Vor dem Schlag kurz auf den Block schauen.",
    "Lieber ein kluger Shot als ein Schlag in den Block."
  ],
  fehler: [
    ["Angreifer schlägt immer hart in den Block.", "Regel: Pro Serie muss jede Lösung einmal kommen."],
    ["Blockout landet im Netz.", "Höher treffen, Ball etwas vor dem Körper."]
  ],
  leichter: "Einerblock oder Blockbrett.",
  schwerer: "Ball etwas tiefer oder ungenauer gestellt.",
  material: "Ballwagen, evtl. Blockbrett.",
  coach: "Nach jeder Serie fragen: Welche Lösung hat am besten funktioniert?",
  sk: { v: [3, 18.4], el: [
    ["p", 1.6, 8.4, "B"], ["p", 2.6, 8.4, "B"], ["p", 7.2, 5, "G"], ["p", 2.4, 4, "G"],
    ["p", 6.2, 10, "Z"], ["p", 1, 11.6, "A"], ["a", "zsp", 5.9, 9.9, 1.3, 10, -0.8],
    ["a", "ang", 1.1, 10, 1.2, 8.9], ["a", "wurf", 1.1, 8.5, -1, 5.6, -0.3], ["a", "ang", 1.4, 10, 3.4, 6.6, 0.5], ["a", "ang", 1.4, 10, 7.8, 3.4, -0.2],
    ["t", -0.6, 5.1, "Blockout"], ["t", 3.8, 6.8, "Shot"]
  ]}
},
{
  id: "hinterfeldangriff", t: "Angriff aus dem Hinterfeld: Pipe und Position 1", p: "schwer", int: 3, min: [15, 20], sp: [6, 12], n: 1,
  th: ["angriff", "schwierig", "konter"],
  kurz: "Angriff von hinter der 3-m-Linie aus der Mitte (Pipe) und von Position 1. Erst nach Freeball, dann aus dem Spiel.",
  ziel: "Den Hinterfeldangriff zu einer echten Waffe machen, statt ihn nur als Notlösung zu spielen.",
  ablauf: [
    "Trainer wirft einen Freeball, die Annahme geht zum Zuspieler.",
    "Der Zuspieler stellt etwa 1 m vor die 3-m-Linie: für die Pipe in die Mitte, für die Diagonale auf Position 1.",
    "Regel: Ein Hinterspieler muss beim Absprung hinter der 3-m-Linie stehen und darf sie nicht berühren. Landen darf er davor (FIVB-Regel 13.2.2).",
    "6 Bälle Pipe, 6 Bälle Position 1. Dann gegen Block und Abwehr."
  ],
  wertung: [
    ["+2", "Punkt."],
    ["+1", "Im Feld, Gegner muss verteidigen."],
    ["−1", "Fehler oder Linienübertritt."]
  ],
  punkte: [
    "Anlauf früher beginnen als vorne, der Ball ist weiter weg.",
    "Absprung hinter der Linie, nach vorne-oben springen.",
    "Zuspiel nicht zu nah ans Netz, sonst wird der Angreifer zu tief."
  ],
  fehler: [
    ["Angreifer tritt auf die Linie.", "Absprungpunkt mit Klebeband 50 cm hinter der Linie markieren."],
    ["Zuspiel zu nah am Netz.", "Zuspieler zielt auf einen Punkt 1 m vor der 3-m-Linie."]
  ],
  leichter: "Ball wird vom Trainer direkt zum Angreifer gestellt.",
  schwerer: "Aus der echten Annahme gegen Aufschlag, Zuspieler wählt zwischen Pipe und Aussen.",
  material: "Ballwagen, Klebeband.",
  coach: "Bei jedem Ball auf den Absprung schauen: hinter der Linie?",
  sk: { v: [3, 18.6], el: [
    ["p", 4.5, 5, "T"], ["p", 6.2, 10, "Z"], ["p", 4.5, 16, "A"], ["p", 7.8, 15.8, "D"], ["p", 2, 15, "L"],
    ["a", "wurf", 4.5, 5.5, 2.2, 14.5, -0.4], ["a", "pass", 2.4, 14.6, 5.8, 10.4, 0.4],
    ["a", "zsp", 5.9, 10.4, 4.5, 11, 0.4], ["a", "lauf", 4.5, 15.5, 4.5, 13], ["a", "ang", 4.5, 12.7, 3, 4],
    ["a", "lauf", 7.8, 15.3, 7.6, 13], ["t", 4.5, 17.6, "Absprung hinter der 3-m-Linie"]
  ]}
},
{
  id: "zuspieler-dump", t: "Zweiter Ball des Zuspielers", p: "schwer", int: 2, min: [10, 15], sp: [4, 10], n: 1,
  th: ["zuspiel", "angriff", "konter"],
  kurz: "Steht der Zuspieler vorne, kann er den zweiten Ball direkt über das Netz legen. Wann lohnt es sich?",
  ziel: "Den Gegner mit dem zweiten Ball überraschen und so leichte Punkte machen.",
  ablauf: [
    "Zuspieler steht vorne. Trainer wirft Annahmen nah ans Netz.",
    "Der Zuspieler springt und entscheidet: zuspielen oder mit der linken Hand (Rechtshänder) über das Netz legen.",
    "Auf der Gegenseite stehen Block und Abwehr. Ist die Zone hinter dem Block leer, legt er.",
    "Höchstens jeder vierte Ball als Überraschung, sonst wird er gelesen."
  ],
  punkte: [
    "Gleich hochspringen wie beim Zuspiel, damit der Block nichts sieht.",
    "Kurz hinter den Block oder in die Mitte legen.",
    "Nur wenn der Ball nah am Netz und gut ist."
  ],
  fehler: [
    ["Zuspieler legt bei jedem Ball.", "Gegner liest das sofort. Überraschung heisst selten."],
    ["Körper dreht sich zum Netz, der Block merkt es.", "Haltung wie beim normalen Zuspiel."]
  ],
  leichter: "Ohne Block auf der Gegenseite.",
  schwerer: "Der Block reagiert frei, der Zuspieler muss den Block lesen.",
  material: "Ballwagen.",
  coach: "Fragen, warum er gelegt hat oder nicht.",
  sk: { v: [4.5, 16], el: [
    ["z", 5.2, 6, 3, 2, "leer?"],
    ["p", 7.4, 8.4, "B"], ["p", 4.5, 5.6, "G"], ["p", 1.8, 6.4, "G"],
    ["p", 7.4, 15, "T"], ["p", 6.6, 9.7, "Z"], ["p", 1, 11.6, "A"],
    ["a", "wurf", 7.4, 14.5, 6.8, 10.2, 0.3], ["a", "ang", 6.5, 9.4, 6.4, 7, 0.5], ["a", "zsp", 6.3, 10, 1.4, 10.2, -0.8]
  ]}
},
{
  id: "drei-ball-welle", t: "Drei-Ball-Welle", p: "schwer", int: 3, min: [15, 25], sp: [10, 14], n: 1,
  th: ["sideout", "konter", "eigenfehler"],
  kurz: "Team A bekommt drei Bälle in Folge: Aufschlag, Freeball und Downball. Nur wer mindestens zwei gewinnt, holt einen Punkt.",
  ziel: "Sideout und Konter in Folge gewinnen, so wie man im Spiel einen Lauf des Gegners stoppt.",
  ablauf: [
    "6 gegen 6. Team B schlägt auf, Team A spielt den Ballwechsel aus.",
    "Danach sofort ein Freeball vom Trainer zu A, dann ein Downball von der Seite B.",
    "Gewinnt A mindestens 2 der 3 Bälle, bekommt A einen Wellenpunkt und rotiert. Sonst bekommt B den Punkt.",
    "Nach 6 Wellen tauschen die Teams die Rollen."
  ],
  wertung: [
    ["1", "Wellenpunkt für das Team, das 2 von 3 Ballwechseln gewinnt."]
  ],
  punkte: [
    "Zwischen den Bällen sofort neu formieren, nicht diskutieren.",
    "Freeball: alle laufen in ihre Angriffsposition.",
    "Downball: Block geht nicht hoch, Abwehr steht tief."
  ],
  fehler: [
    ["Nach einem verlorenen Ball lassen alle die Köpfe hängen.", "Sofort klatschen und weiter, der nächste Ball kommt in 3 s."]
  ],
  leichter: "Nur 2 Bälle: Aufschlag und Freeball.",
  schwerer: "A braucht alle 3 Bälle für den Punkt.",
  material: "Ballwagen beim Trainer, Leibchen.",
  coach: "Tempo hochhalten, der nächste Ball kommt, sobald der letzte tot ist.",
  sk: { v: [-1.2, 19.6], el: [
    ["p", 4.5, -0.6, "S"], ["p", 9.9, 12, "T"], ["p", 4.5, 4, "G"],
    ["p", 1.5, 10.4, "A"], ["p", 4.5, 10.4, "M"], ["p", 7.5, 10.4, "Z"], ["p", 1.5, 15, "L"], ["p", 4.5, 15.6, "A"], ["p", 7.5, 15, "D"],
    ["a", "auf", 4.5, -0.1, 4.5, 15, 0.3], ["a", "wurf", 9.5, 12.2, 7.6, 14.4, 0.4], ["a", "ang", 4.5, 4.5, 2, 14.4, -0.3],
    ["t", 6.6, 1.6, "1 Aufschlag"], ["t", 9.9, 13.2, "2 Freeball"], ["t", 1.6, 2.2, "3 Downball"]
  ]}
},
{
  id: "aufholjagd", t: "Aufholjagd ab 18:22", p: "spiel", int: 3, min: [15, 25], sp: [12, 14], n: 1,
  th: ["kopf", "eigenfehler", "rotation"],
  kurz: "Jeder Satz startet bei 18:22. Das hintere Team muss den Lauf drehen, das vordere Team darf nicht einbrechen.",
  ziel: "Ruhig bleiben im Rückstand und einen Lauf des Gegners stoppen, statt selbst einzubrechen.",
  ablauf: [
    "6 gegen 6. Team A beginnt mit 18, Team B mit 22. Team B schlägt auf.",
    "Gespielt wird bis 25 mit 2 Punkten Abstand.",
    "Nächster Satz: Rollen tauschen, beide Teams rotieren um eine Position.",
    "Nach jedem Satz 30 s: Was hat den Lauf gestoppt oder gestartet?"
  ],
  punkte: [
    "Im Rückstand: einen Ball nach dem anderen, kein Risiko beim Aufschlag ohne Grund.",
    "In Führung: den eigenen Plan weiterspielen, nicht passiv werden.",
    "Nach jedem Punkt kurz zusammenkommen."
  ],
  fehler: [
    ["Nach 2 Punkten Rückstand mehr Risiko und mehr Fehler.", "Regel für das hintere Team: Aufschlagfehler zählt doppelt."],
    ["Führendes Team spielt nur noch sicher und passiv.", "Weiter angreifen, Druck im Aufschlag behalten."]
  ],
  leichter: "Start bei 20:22.",
  schwerer: "Start bei 16:22, oder das führende Team bekommt Fehler doppelt angerechnet.",
  material: "Leibchen, Punktetafel.",
  coach: "Nach jedem Satz kurz fragen, was den Lauf gestoppt hat.",
  sk: { v: [-0.5, 18.6], el: [
    ["t", 4.5, 1.2, "Team B: 22"], ["t", 4.5, 17.8, "Team A: 18"],
    ["p", 1.5, 7.6, "X"], ["p", 4.5, 7.6, "X"], ["p", 7.5, 7.6, "X"], ["p", 1.5, 3.4, "X"], ["p", 4.5, 2.8, "X"], ["p", 7.5, 3.4, "X"],
    ["p", 1.5, 10.4, "X"], ["p", 4.5, 10.4, "X"], ["p", 7.5, 10.4, "X"], ["p", 1.5, 14.6, "X"], ["p", 4.5, 15.2, "X"], ["p", 7.5, 14.6, "X"]
  ]}
},
{
  id: "volleyball-tennis", t: "Volleyball-Tennis", p: "spiel", int: 1, min: [10, 20], sp: [4, 16], n: 1,
  th: ["spass", "abwehr"],
  kurz: "2 gegen 2 oder 3 gegen 3: Nach jedem Kontakt darf der Ball einmal auf den Boden springen.",
  ziel: "Viele Kontakte, langes Spiel, Spass. Gut zum Schluss oder für müde Beine.",
  ablauf: [
    "Kleinfeld oder halbes Feld, Netz normal hoch.",
    "Pro Seite höchstens drei Kontakte, zwischen den Kontakten darf der Ball einmal aufspringen.",
    "Angriff nur als Shot, kein harter Schlag.",
    "Sätze bis 11, Sieger bleibt auf dem Feld."
  ],
  punkte: [
    "Den Aufprall nutzen, um richtig unter den Ball zu kommen.",
    "Sauberes oberes Zuspiel.",
    "Platzieren statt schlagen."
  ],
  fehler: [
    ["Ball springt zweimal.", "Früher hinlaufen, der Aufprall gibt Zeit, aber nicht unendlich."]
  ],
  leichter: "Zwei Aufpraller erlaubt.",
  schwerer: "Aufprall nur noch beim ersten Kontakt.",
  material: "1 Ball pro Feld, Band zum Teilen.",
  coach: "Locker lassen, Lachen ist erlaubt.",
  sk: { v: [-0.5, 18.6], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 1.6, 4.5, "X"], ["p", 3, 7, "X"], ["p", 1.6, 13.5, "X"], ["p", 3, 11, "X"],
    ["a", "wurf", 2, 4.8, 2.4, 14, 0.6], ["t", 2.2, 15.4, "1 x Aufprall"]
  ]}
},
{
  id: "dehnen-boden", t: "Dehnen am Boden mit Atmung", p: "cool", int: 1, min: [6, 10], sp: [2, 20], n: 0,
  th: ["koerper", "kopf"],
  kurz: "5 ruhige Positionen am Boden mit langer Ausatmung: Hüfte, Oberschenkel, Rücken, Schultern.",
  ziel: "Puls runter, Muskeln lockern und das Training ruhig beenden.",
  ablauf: [
    "Alle auf Matten oder dem Hallenboden, einer leitet an.",
    "Jede Position 40 bis 60 s, 4 s einatmen, 6 s ausatmen."
  ],
  st: [
    ["Kind-Position", "60 s", "Knie breit, Arme weit nach vorne, Stirn am Boden."],
    ["Taube (Hüfte)", "45 s pro Seite", "Vorderes Bein angewinkelt vor dem Körper, Oberkörper langsam nach vorne."],
    ["Oberschenkel vorne in Seitlage", "40 s pro Seite", "Ferse zum Gesäss ziehen, Hüfte nach vorne."],
    ["Drehsitz", "40 s pro Seite", "Ein Bein über das andere, Oberkörper dreht zur Seite des oberen Knies."],
    ["Rückenlage, Arme seitlich", "60 s", "Knie fallen zur Seite, Schultern bleiben am Boden, Seite wechseln."]
  ],
  punkte: [
    "Dehnen bis zu einem leichten Zug, nicht bis zum Schmerz.",
    "Lange ausatmen, ruhig werden.",
    "Nicht wippen."
  ],
  fehler: [
    ["Alle reden und dehnen nur nebenbei.", "Eine Minute ganz ruhig, dann reden."]
  ],
  leichter: "Nur 3 Positionen.",
  schwerer: "Jede Position 90 s.",
  material: "Matten, wenn vorhanden.",
  coach: "Am Ende kurz sagen, was nächstes Training dran ist."
},
// ---------------- PAKET 5: SWISS VOLLEY (mobilesport.ch, CC BY-NC-SA 4.0) ----------------
{
  id: "sv-half-speedgame", t: "Half-Speedgame", p: "schwer", int: 3, min: [15, 20], sp: [10, 12], n: 1,
  th: ["aufschlag", "abwehr", "eigenfehler"],
  kurz: "4 gegen 4 auf 2/3 des Feldes. Wer den Punkt macht, wechselt ein Duo aus und schlägt sofort wieder auf.",
  ziel: "Mit mutigem Aufschlag Druck machen und nach dem Aufschlag sofort in die Abwehrposition gehen.",
  ablauf: [
    "Feld auf 2/3 der Breite verkleinern (6 m). 6 Spieler pro Seite, je 4 auf dem Feld, 2 warten als Duo hinter der Grundlinie.",
    "Team 1 schlägt auf Team 2 auf, der Ballwechsel wird ausgespielt.",
    "Punkt für Team 1: Das wartende Duo von Team 1 ersetzt ein Duo auf dem Feld und schlägt sofort auf. Team 2 bleibt gleich, aber höchstens 3 Ballwechsel lang.",
    "Punkt für Team 2: Dasselbe umgekehrt. Das wartende Duo von Team 2 kommt rein und schlägt auf.",
    "Hoher Rhythmus: Der nächste Aufschlag kommt, sobald das neue Duo steht.",
    "Nach jedem Satz rücken die Duos eine Linie weiter."
  ],
  wertung: [
    ["Start 18:18", "Satz bis 25."]
  ],
  punkte: [
    "Der Aufschlag ist die einzige Aktion ohne Zeitdruck und die erste Angriffsmöglichkeit.",
    "Mutig aufschlagen: Ein guter Aufschlag verhindert einen kontrollierten Aufbau, dann ist der Gegenangriff leichter zu verteidigen.",
    "Nach dem Aufschlag sofort in die Grundposition Abwehr."
  ],
  fehler: [],
  fr: [
    "In welchen Situationen ist es sinnvoll, viel Risiko im Aufschlag einzugehen, und in welchen weniger?",
    "Wie kannst du den Ball aufwerfen, um mit dem Aufschlag Druck zu machen?",
    "Wie kannst du aufschlagen, um die Annahme möglichst zu erschweren?",
    "Was ist deine nächste Aktion nach dem Aufschlag? Weshalb?"
  ],
  leichter: "Der zweite Ballkontakt wird gefangen und geworfen.",
  schwerer: "Spielfeld weiter verkleinern.",
  material: "Hütchen oder Klebband für die Feldgrenze.",
  coach: "Tempo hochhalten: Neues Duo rein, sofort aufschlagen.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-mutigem-service-eine-vorteilhafte-situation-schaffen-half-speedgame/",
  anp: "Normaler Aufschlag und Angriff mit Sprung, wie im Spiel. Feldbreite 6 m statt kurzes Netz.",
  sk: { v: [-1.2, 18.8], el: [
    ["z", 6, 0, 3, 18, "aus"],
    ["p", 1, -0.6, "S"], ["p", 4.6, 3.4, "G"], ["p", 1.2, 7.4, "G"], ["p", 4.6, 7.4, "G"],
    ["p", 1, 14, "X"], ["p", 4.2, 14, "X"], ["p", 2.6, 16.2, "X"], ["p", 5.2, 15.2, "X"],
    ["a", "auf", 1, -0.1, 2.4, 15.7, 0.5], ["a", "lauf", 1, -0.1, 1.2, 3.4, 0],
    ["t", 3, 18.6, "Wartendes Duo hinter der Linie"]
  ]}
},
{
  id: "sv-nimm-an-und-lauf", t: "Nimm an und lauf!", p: "schwer", int: 2, min: [15, 20], sp: [10, 12], n: 1,
  th: ["annahme", "sideout", "angriff"],
  kurz: "Drei Annahmespieler spielen den Aufschlag hoch ins Haus, laufen sofort an und greifen in eine Zielzone an.",
  ziel: "Die Annahme zu dritt organisieren, hoch ins Haus spielen und schnell in die Startposition Angriff kommen.",
  ablauf: [
    "Feld auf 6 m Breite verkleinern. 6 Spieler pro Seite. Die Ballwechsel finden abwechselnd auf beiden Seiten statt.",
    "Aufschläger schlägt auf einen der drei Annahmespieler auf und geht danach sofort in die Grundposition Abwehr.",
    "Annahme hoch ins Haus. Alle drei Annahmespieler laufen sofort in die Startposition Angriff.",
    "Zuspieler spielt auf Position 4, Position 2 oder Hinterfeld Position 6.",
    "Angriff in die markierte Zielzone. Der Aufschläger verteidigt und fängt den Ball danach.",
    "Nach 12 Aufschlägen wechseln die Duos: Aufschläger und Wartender, dann Zuspieler und Position 2, dann Position 6 und Position 4."
  ],
  punkte: [
    "Ball möglichst früh treffen und aktiv aus einer stabilen Position spielen.",
    "Lieber seitlich und stabil annehmen als frontal und in Bewegung.",
    "Hoch ins Haus, damit der Zuspieler alle Optionen hat."
  ],
  fehler: [],
  fr: [
    "Was könnt ihr vor der Annahme tun, um die Chance auf eine gute Annahme zu erhöhen?",
    "Weshalb ist eine hohe Annahme ins Haus wichtig?",
    "Wie gebe ich meinem Zuspieler Raum und Zeit?"
  ],
  leichter: "Aufschlag als Wurf.",
  schwerer: "Eine Anzahl Treffer in die Zielzone als Ziel vorgeben.",
  material: "Hütchen für Feldgrenze und Zielzone.",
  coach: "Nach der Annahme sofort laufen, nicht dem Ball nachschauen.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-der-annahme-das-offensivspiel-bestmoeglich-einleiten-nimm-an-und-lauf/",
  anp: "Normaler Aufschlag statt Wurf als Grundform. Feld 6 m breit (2/3 des Feldes).",
  sk: { v: [-1.2, 18.8], el: [
    ["z", 0, 0, 2.5, 9, "Zielzone"], ["l", 6, -0.3, 6, 18.3],
    ["p", 3.6, -0.6, "S"], ["p", 5.2, -0.6, "X"],
    ["p", 1.2, 14.6, "A"], ["p", 3, 15.8, "X"], ["p", 4.8, 14.6, "D"], ["p", 5.3, 17.2, "Z"],
    ["a", "auf", 3.6, -0.1, 3, 15.3, 0], ["a", "lauf", 3.4, -0.1, 3.9, 4.2, 0],
    ["a", "lauf", 5.3, 16.7, 5, 10.1, 0], ["a", "lauf", 1.2, 14.1, 0.4, 12.2, 0.4],
    ["a", "ang", 0.8, 10.4, 1.3, 6, 0]
  ]}
},
{
  id: "sv-hit-it", t: "6 gegen 3: Hit it if you can", p: "schwer", int: 3, min: [20, 25], sp: [10, 13], n: 1,
  th: ["angriff", "sideout", "konter"],
  kurz: "Sechs greifen gegen drei Hinterspieler an. Harte Diagonalangriffe in die tiefen Ecken zählen doppelt.",
  ziel: "Schnell und explosiv anlaufen und den Ball hart diagonal in die markierte Zone angreifen.",
  ablauf: [
    "Team 2 steht mit 6 Spielern in einer Rotation. Team 1 hat nur 3 Hinterspieler auf dem Feld. Dazu kommen 3 Aufschläger und 1 Downball-Spieler an der Seite.",
    "1. Ball: Aufschlag auf Team 2. Team 2 baut auf und greift an: über Position 3 (Richtung frei) oder über Position 2 und 4 (hart diagonal).",
    "Die 3 Hinterspieler von Team 1 verteidigen und fangen den Ball.",
    "2. Ball: Team 2 geht in die Grundposition Abwehr. Der Downball-Spieler spielt einen Downball auf Team 2, wieder Aufbau und Angriff wie beim 1. Ball.",
    "Die Vorderzone auf der Seite von Team 1 ist aus.",
    "Die Aufschläger wechseln sich ab und zählen den Spielstand laut. Nach dem Satz schlägt Team 2 auf Team 1 auf, und ein neuer Downball-Spieler wird bestimmt.",
    "Zwei Rotationen, je zwei Sätze."
  ],
  wertung: [
    ["Start 18:20", "Team 2 liegt hinten. Satz bis 25."],
    ["2 Punkte", "Direkter Punkt von Team 2 in die markierte Zone lang diagonal."],
    ["Gegner +1", "Team 1 verteidigt hoch ins Haus und fängt den Ball."]
  ],
  punkte: [
    "So früh wie möglich in die Startposition Angriff.",
    "Kontrolliertes Zuspiel, dann harter Angriff.",
    "Risiko steuern: in jeder Situation die beste Option wählen."
  ],
  fehler: [],
  fr: [
    "Wie kannst du deinen Angriff ideal vorbereiten?",
    "Wie kannst du anlaufen, um explosiv abzuspringen?",
    "Weshalb soll die Zone mit einem harten Angriff getroffen werden?"
  ],
  leichter: "Aufschlag als Wurf. Der Trainer spielt Freebälle statt Downbälle.",
  schwerer: "Nur harte Diagonalangriffe oder Angriffe über Position 3 geben Punkte.",
  material: "Bestehende Linien als Zielzone nutzen, keine Matten.",
  coach: "Spielstand laut zählen lassen. Doppelpunkte bewusst feiern.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-mutigem-und-variantenreichem-offensivspiel-punkten-6-gegen-3-hit-it-if-you-can/",
  anp: "Original im System 6-2 mit Rotation 5 und 6. Bei euch im eigenen System, zum Beispiel mit eurer Problemrotation.",
  sk: { v: [-1.2, 18.8], el: [
    ["z", 0, 0, 2, 3, "x2"], ["z", 7, 0, 2, 3, "x2"], ["z", 0, 6, 9, 3, ""], ["t", 0.8, 8, "aus"],
    ["p", 3, -0.6, "S"], ["p", 9.9, 3.5, "X"],
    ["p", 1.5, 2.8, "G"], ["p", 4.5, 1.8, "G"], ["p", 7.5, 2.8, "G"],
    ["p", 1.6, 14.4, "A"], ["p", 4.5, 15.6, "L"], ["p", 7.4, 14.4, "A"], ["p", 4.5, 10.6, "M"], ["p", 7.6, 11.3, "D"], ["p", 6.5, 10.2, "Z"],
    ["a", "auf", 3, -0.1, 4.3, 15.1, 0],
    ["a", "ang", 1.4, 10, 7.8, 2, 0], ["a", "ang", 7.7, 10.6, 1.2, 2, 0]
  ]}
},
{
  id: "sv-best-of-4", t: "Best of 4: Block lesen", p: "schwer", int: 3, min: [15, 20], sp: [11, 13], n: 1,
  th: ["block", "abwehr"],
  kurz: "Minisätze mit 4 Aufschlägen. Der Block wählt seine Startposition nach den Angriffsoptionen des Gegners.",
  ziel: "Die Startposition Block passend zu den Angriffsmöglichkeiten wählen und die Optionen des Gegners einschränken.",
  ablauf: [
    "Team 2 schlägt auf Team 1 auf (2/3 des Feldes). Team 1 baut auf und greift über Position 2, 3 oder 4 an.",
    "Team 2 blockt und verteidigt, spielt den zweiten Kontakt und fängt den Ball. Dann geht der Ball zurück zum Trainer.",
    "Minisatz mit 4 Aufschlägen: In den ersten drei muss jeder Angreifer einmal angreifen (Position 2, 3 und 4).",
    "Im vierten Ballwechsel entscheidet der Zuspieler frei.",
    "Wechsel: Aussen 1 und 2 mit Aussen 3 und 4, Mitte 1, 2 und 3 der Reihe nach, Diagonal 1 mit 2, Zuspieler 1 mit 2."
  ],
  wertung: [
    ["Satzgewinn", "Kill-Block von Team 2 oder Blockout von Team 1 entscheidet den Minisatz sofort."],
    ["+1 Team 2", "Team 2 fängt den zweiten Kontakt, oder Angriffsfehler Team 1."],
    ["+1 Team 1", "Team 2 kann den zweiten Kontakt nicht fangen, oder Aufschlagfehler Team 2."],
    ["Ass", "Erstes Ass im Minisatz: kein Punkt, Freeball für Team 1. Zweites Ass: Punkt für Team 2."]
  ],
  punkte: [
    "Ein Block ist auch ohne Ballkontakt erfolgreich, wenn er den Angreifer in eine Richtung zwingt.",
    "Das Spiel des Gegners lesen und rasch verschieben.",
    "Hände vor dem Angriffsschlag möglichst nah an den Ball, über das Netz greifen."
  ],
  fehler: [],
  fr: [
    "Was machst du im Block, wenn auf der anderen Seite nur noch zwei oder eine Angriffsoption bleibt?",
    "Wann passt du deine Startposition Block an?",
    "Worauf achtest du bei der Blockposition?"
  ],
  leichter: "Freebälle vom Trainer statt Aufschläge.",
  schwerer: "Keine Zuspielreihenfolge vorgeben.",
  material: "Hütchen für das 2/3-Feld, Bälle beim Trainer.",
  coach: "Vor jedem Aufschlag laut ansagen lassen, wie viele Optionen der Gegner noch hat.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-dem-block-die-gegnerischen-angriffsoptionen-gezielt-einschraenken-best-of-4/",
  anp: "Original im System 5-1 mit genau 13 Rollen. Mit 12 Spielern macht der Trainer den Freeball nach dem ersten Ass.",
  sk: { v: [-1.2, 19.2], el: [
    ["z", 0, 0, 2.5, 6, "aus"],
    ["p", 4.5, 3.4, "G"], ["p", 7.5, 3.4, "G"], ["p", 1.4, 7.8, "G"], ["p", 3.4, 7.4, "G"], ["p", 5.6, 7.8, "G"],
    ["p", 1.5, 9.8, "A"], ["p", 4.5, 9.8, "M"], ["p", 7.5, 9.8, "Z"], ["p", 2.4, 14.6, "M"], ["p", 7.4, 14.6, "D"],
    ["p", 6.8, 18.7, "S"], ["p", -0.9, 12.6, "T"],
    ["a", "auf", 6.8, 18.2, 4.6, 4, 0.6], ["a", "lauf", 4.5, 10.3, 2.1, 10.3, 0.4],
    ["t", 3.4, 17.4, "Block wählt: 2, 3 oder 4?"]
  ]}
},
{
  id: "sv-blocke-oder-lauf", t: "Blocke oder lauf!", p: "schwer", int: 3, min: [15, 20], sp: [8, 16], n: 1,
  th: ["block", "abwehr", "konter"],
  kurz: "2 gegen 2 auf dem halben Feld. Der Netzspieler entscheidet blitzschnell: blocken oder lösen.",
  ziel: "Schnell entscheiden, ob blocken oder lösen, und danach sofort in die Startposition Abwehr.",
  ablauf: [
    "Feld der Länge nach halbieren (4,5 m breit). 4 Spieler pro Seite, je 2 auf dem Feld.",
    "Der Werfer auf der anderen Seite wählt jedes Mal eine von zwei Varianten und wirft den Ball von unten über das Netz.",
    "Variante 1: Der Netzspieler löst vom Netz. Abwehr durch einen der beiden, Zuspiel durch den anderen, Angriff. Der Ballwechsel wird ausgespielt.",
    "Variante 2: Der Netzspieler blockt. Der Hinterspieler verteidigt, der Blocker spielt zu, der Hinterspieler greift an. Der Ballwechsel wird ausgespielt.",
    "Zwei Werfer wechseln sich ab und werfen zusammen 6 Bälle. Nach jedem Ballwechsel kommen die Wartenden aufs Feld.",
    "Nach 6 Ballwechseln ersetzen die Gegner die Werfer. Nach 4 Durchgängen Seite wechseln: Block auf Position 2 statt 4."
  ],
  punkte: [
    "Der Block schränkt den Angreifer ein, auch ohne Ballkontakt.",
    "Beim Lösen den Ball und den Angreifer im Blick behalten.",
    "Nach dem Lösen stabil stehen, bevor der Angriff kommt."
  ],
  fehler: [],
  fr: [
    "Wie kommst du aus der Startposition Block möglichst schnell in die Startposition Abwehr?",
    "Worauf achtest du nach dem Lösen vom Block?",
    "Worauf achtest du beim Blocken?",
    "Wohin schaust du beim Lösen, damit du gut weiterspielen kannst?"
  ],
  leichter: "Die Werfer werfen höher und direkt auf einen Spieler.",
  schwerer: "Selbstangriff statt Wurf: aus dem Stand heisst lösen, aus dem Sprung heisst blocken.",
  material: "Hütchen oder Leine für die Feldteilung, Bälle bei den Werfern.",
  coach: "Entscheid früh treffen. Halbe Sachen (halb blocken, halb lösen) sofort ansprechen.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-dem-block-die-gegnerischen-angriffsoptionen-gezielt-einschraenken-blocke-oder-lauf/",
  anp: "Original 2 gegen 2 im Beachfeld. Bei euch auf dem halben Hallenfeld, zwei Felder pro Netz. Mit 12 Spielern: 6 pro Feld, dann warten weniger.",
  sk: { v: [-1.2, 18.8], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 2.2, 3, "G"], ["p", 3, 8.2, "G"], ["p", 3, 9.8, "X"], ["p", 2, 15, "X"],
    ["a", "wurf", 3, 7.7, 1.4, 12.4, 0.6], ["a", "lauf", 3.1, 10.3, 3.6, 12.8, 0],
    ["t", 2.25, 17.6, "Blocken oder lösen?"], ["t", 6.75, 13.5, "2. Feld"]
  ]}
},
{
  id: "sv-annahme-vs-abwehr", t: "Annahme gegen Verteidigung", p: "schwer", int: 2, min: [15, 20], sp: [8, 16], n: 1,
  th: ["abwehr", "annahme", "angriff"],
  kurz: "2 gegen 2 auf dem halben Feld. Ein Team schlägt immer auf und muss vielseitige Angriffe verteidigen.",
  ziel: "Vielseitige Angriffe verteidigen: rechtzeitig stabil stehen und den Ball um jeden Preis hoch halten.",
  ablauf: [
    "Feld der Länge nach halbieren. Team 1 hat 4 Spieler, Team 2 zwei Duos (gelb und violett).",
    "Team 1 schlägt immer auf. Jeder Ballwechsel wird ausgespielt.",
    "Minisätze auf zwei Gewinnballwechsel: Team 1 gegen Duo gelb, dann gegen Duo violett.",
    "Bei Team 1 rotieren nach jedem Ballwechsel die Spieler auf dem Feld und an der Linie.",
    "Nach 6 Minisätzen wechseln die Rollen: Ein Duo von Team 2 wird Team 1."
  ],
  wertung: [
    ["Big-Point", "Für den Gewinn eines Minisatzes. Jedes Team zählt seine Big-Points selbst."],
    ["Big-Point direkt", "Team 2 trifft mit einem Angriffspunkt eine markierte Zone."]
  ],
  punkte: [
    "Rechtzeitig auf die vorher abgemachte Grundposition, stillstehen, bereit sein.",
    "Wer nicht blockt, verteidigt und rechnet damit, dass der Ball zu ihm kommt.",
    "Den Ball um jeden Preis hoch im Spiel halten."
  ],
  fehler: [],
  fr: [
    "Wie und wann passt du deine Startposition Abwehr an?",
    "Worauf achtest du vor der eigentlichen Abwehraktion?",
    "Wie könnt ihr zu zweit einen möglichst grossen Bereich abdecken?"
  ],
  leichter: "Feld von Team 1 verkleinern.",
  schwerer: "Freeball statt Aufschlag.",
  material: "Hütchen für Feldteilung und Zonen (Ecken hinten, Mitte hinten, kurze Ecken am Netz).",
  coach: "Vor jedem Angriff muss die Abwehr stehen. Wer noch läuft, verliert den Ball.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-erfolgreichem-defensivspiel-einen-gegenangriff-ermoeglichen-annahme-vs-verteidigung/",
  anp: "Original 2 gegen 2 im Beachfeld mit Zonen im Sand. Bei euch auf dem halben Hallenfeld, Zonen mit Hütchen.",
  sk: { v: [-1.2, 19.2], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["z", 0, 16.6, 1.4, 1.4, ""], ["z", 1.55, 16.6, 1.4, 1.4, ""], ["z", 3.1, 16.6, 1.4, 1.4, ""], ["z", 0, 9, 1.3, 1.3, ""], ["z", 3.2, 9, 1.3, 1.3, ""],
    ["p", 1.2, 4, "G"], ["p", 3.3, 4, "G"],
    ["p", 2.25, 10, "X"], ["p", 1.2, 18.7, "S"],
    ["a", "auf", 1.2, 18.2, 1.3, 4.5, 0.4], ["a", "ang", 1.5, 8.3, 0.7, 17.2, 0],
    ["t", 2.6, 15.4, "Zonen = Big-Point"], ["t", 6.75, 13.5, "2. Feld"]
  ]}
},
{
  id: "sv-gewinner-bekommt-4", t: "Gewinner bekommt 4", p: "schwer", int: 3, min: [20, 25], sp: [12, 14], n: 1,
  th: ["abwehr", "konter", "schwierig"],
  kurz: "6 gegen 6. Wer den Aufschlag-Ballwechsel gewinnt, bekommt vier verschiedene Bälle: Freeball, Downball, Overpass, Bounce.",
  ziel: "Den Ball hoch ins Haus verteidigen und daraus den Gegenangriff spielen.",
  ablauf: [
    "Team 1 startet in Rotation 1, Team 2 in Rotation 3.",
    "Aufschlag Team 2 auf Team 1, der Ballwechsel wird ausgespielt.",
    "Das Gewinnerteam bekommt danach vier Bälle, jeder wird ausgespielt: 1. Freeball, 2. Downball, 3. Overpass (geworfen), 4. Bounce.",
    "Bounce: Der Ball springt einmal auf der eigenen Seite auf, dann bleiben noch zwei Kontakte.",
    "Der Trainer gibt den Ball jeweils einem Spieler, der den Ball spielt. Oder der Trainer spielt die Bälle selbst.",
    "Dann wieder von vorn, Aufschlag von Team 1 auf Team 2.",
    "Rotation nach jedem Satz: 1, 4, 6, 3, 5, 2."
  ],
  wertung: [
    ["Start 18:18", "Satz bis 25. Jeder Ballwechsel zählt."]
  ],
  punkte: [
    "Eine gute Abwehr verwandelt den gegnerischen Angriff in den eigenen Angriff.",
    "Rechtzeitig in einer stabilen, reaktionsbereiten Position stehen.",
    "Alle, die nicht blocken, sind bereit für die Abwehr und rechnen mit dem Ball."
  ],
  fehler: [],
  fr: [
    "Wie organisiert ihr euch als Abwehrteam bei den vier Bällen?",
    "Wie verteidigst du so, dass ein Angriff möglich bleibt?",
    "Wie entscheidest du im Gegenangriff nach der Abwehr, ob du voll angreifst, platzierst oder sicher spielst?"
  ],
  leichter: "Das Gewinnerteam bekommt vier Downbälle.",
  schwerer: "Das Gewinnerteam bekommt vier Freebälle.",
  material: "Bälle beim Trainer an der Seitenlinie.",
  coach: "Die vier Bälle ohne Pause nacheinander bringen.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-erfolgreichem-defensivspiel-einen-gegenangriff-ermoeglichen-gewinner-in-bekommt-4/",
  anp: "Die letzte Coachingfrage nennt im Original die Ampel. Hier umschrieben als Entscheid voll angreifen, platzieren oder sicher.",
  sk: { v: [-1.2, 18.8], el: [
    ["p", 1.5, 3.5, "G"], ["p", 4.5, 4.2, "G"], ["p", 7.5, 3.5, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.5, 14.5, "A"], ["p", 4.5, 15.5, "L"], ["p", 7.5, 14.5, "A"], ["p", 1.5, 10.4, "D"], ["p", 4.5, 10.4, "M"], ["p", 7.5, 10.4, "Z"],
    ["p", 9.9, 5, "T"], ["a", "wurf", 9.7, 5.5, 3, 13.5, 0],
    ["t", 4.5, 17.6, "Freeball, Downball, Overpass, Bounce"]
  ]}
},
{
  id: "sv-service-down-down", t: "Aufschlag, Down, Down", p: "spiel", int: 3, min: [20, 25], sp: [12, 14], n: 1,
  th: ["sideout", "konter", "abwehr"],
  kurz: "6 gegen 6 mit drei Ballwechseln am Stück: Aufschlag, dann zwei Downbälle. Wer alle drei gewinnt, holt einen Big-Point.",
  ziel: "Die Handlungskette im Ballwechsel effizient ausführen und die nächste Aktion früh vorbereiten.",
  ablauf: [
    "Beide Teams starten in Rotation 1. Alle Ballwechsel werden ausgespielt.",
    "Aufschlag Team 1 auf Team 2.",
    "Danach Downball vom Trainer auf Team 2, dann ein zweiter Downball auf Team 2.",
    "Danach derselbe Ablauf auf der anderen Seite: Aufschlag Team 2 auf Team 1, zwei Downbälle auf Team 1.",
    "Steht es nach zwei Ballwechseln 1:1, wird der dritte Ball nicht mehr gespielt.",
    "Insgesamt 6 Minisätze. Rotation 1, 6 und 5 je zweimal."
  ],
  wertung: [
    ["Big-Point", "Ein Team gewinnt alle drei Ballwechsel."],
    ["Minisatz", "Zwei Big-Points."]
  ],
  punkte: [
    "Jede Aktion der Handlungskette so früh wie möglich vorbereiten.",
    "Von der Annahmeposition schnell in die Startposition Angriff.",
    "Nach dem Block umdrehen und sofort vom Netz lösen."
  ],
  fehler: [],
  fr: [
    "Welche Handlungen machst du als Angreifer vom Anfang bis zum Ende des Ballwechsels?",
    "Wie kannst du dich möglichst effizient verschieben?",
    "Wie kannst du anlaufen, um möglichst explosiv abzuspringen?"
  ],
  leichter: "Aufschlag als Wurf.",
  schwerer: "Der Trainer erschwert die Downbälle.",
  material: "Bälle beim Trainer.",
  coach: "Downbälle sofort nach dem Ballwechsel bringen, damit niemand stehen bleibt.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-waehrend-des-ballwechsels-die-naechste-aktion-schnellstmoeglich-vorbereiten-service-down-down/",
  anp: "Original im System 6-2. Bei euch im eigenen System, Rotationen nach Bedarf.",
  sk: { v: [-1.2, 18.8], el: [
    ["p", 1.5, 3.5, "G"], ["p", 4.5, 4.2, "G"], ["p", 7.5, 3.5, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.6, 14.4, "A"], ["p", 4.5, 15.4, "L"], ["p", 7.4, 14.4, "A"], ["p", 4.5, 10.8, "M"], ["p", 7.6, 11.4, "D"], ["p", 6.6, 10.2, "Z"],
    ["p", 3, -0.6, "S"], ["p", 9.9, 6.5, "T"],
    ["a", "auf", 3, -0.1, 1.6, 13.9, 0], ["a", "wurf", 9.7, 6.9, 2.2, 13.6, 0],
    ["t", 4.5, 17.6, "1. Aufschlag  2. Down  3. Down"]
  ]}
},
{
  id: "sv-klaemmerlispiel", t: "Klämmerlispiel", p: "spiel", int: 2, min: [20, 25], sp: [12, 14], n: 1,
  th: ["kopf", "eigenfehler", "sideout"],
  kurz: "6 gegen 6. Eine Wäscheklammer am Netz zeigt den Stand. Wer zuerst am Ziel ist, muss den Sieg mit einem Sideout bestätigen.",
  ziel: "Den letzten Ballwechsel schnell abhaken und sich auf den nächsten fokussieren.",
  ablauf: [
    "Zwischen den Ballwechseln: 1. als Team zusammenkommen, 2. sich beruhigen, 3. sich vorbereiten, 4. den nächsten Ballwechsel vorstellen.",
    "Aufschlag Team 2 auf Team 1, ein Ballwechsel wird ausgespielt.",
    "Danach Downball vom Trainer auf das Team, das den ersten Ballwechsel verloren hat. Dann wieder von vorn.",
    "Eine Wäscheklammer hängt in der Netzmitte (Startlinie). Nach jedem Punkt schiebt ein Spieler des punktenden Teams die Klammer eine Masche weiter.",
    "Team 1 spielt nach oben, Team 2 nach unten. Das Ziel liegt 2 Maschen über oder unter der Startlinie.",
    "Am Ziel hat ein Team erst provisorisch gewonnen. Es muss den Sieg mit einem Punkt aus der Annahme bestätigen (Aufschlag vom Gegner).",
    "Gelingt der Sideout, ist der Satz gewonnen. Sonst geht die Klammer zurück auf die Startlinie und der Satz beginnt neu.",
    "Rotation nach jedem Satz."
  ],
  punkte: [
    "Egal ob Punkt oder Fehler: Die nächste Aufgabe steht schon an.",
    "Die kurze Zeit zwischen zwei Punkten nutzen: zuerst verarbeiten, dann fokussieren.",
    "Gegenseitig unterstützen, besonders nach einem Fehler."
  ],
  fehler: [],
  fr: [
    "Was könnt ihr tun, um den letzten Ballwechsel schnell abzuschliessen?",
    "Was hilft dir, dich auf den nächsten Ballwechsel zu konzentrieren?",
    "Wie könnt ihr euch gegenseitig unterstützen?",
    "Weshalb ist es wichtig, dass ihr euch gegenseitig unterstützt?"
  ],
  leichter: "Freeball statt Downball vom Trainer.",
  schwerer: "Ziel 3 oder 4 Maschen von der Startlinie entfernt.",
  material: "1 Wäscheklammer, Bälle beim Trainer.",
  coach: "Auf die vier Schritte zwischen den Ballwechseln achten, nicht nur auf das Resultat.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-den-abgeschlossenen-ballwechsel-mental-verarbeiten-und-sich-neu-fokussieren-klaemmerlispiel/",
  anp: "Unverändert übernommen. Passt zu euren Fehlerserien.",
  sk: { v: [-1.2, 18.8], el: [
    ["p", 1.5, 3.5, "G"], ["p", 4.5, 4.2, "G"], ["p", 7.5, 3.5, "G"], ["p", 1.5, 7.6, "G"], ["p", 3.2, 7.6, "G"], ["p", 7.5, 7.6, "G"],
    ["p", 1.6, 14.4, "A"], ["p", 4.5, 15.4, "L"], ["p", 7.4, 14.4, "A"], ["p", 3.2, 10.6, "M"], ["p", 7.6, 11.2, "D"], ["p", 6.6, 10.2, "Z"],
    ["k", 5, 9], ["t", 5, 8.2, "Klammer"],
    ["p", 3, -0.6, "S"], ["p", 9.9, 6.5, "T"],
    ["a", "auf", 3, -0.1, 1.6, 13.9, 0],
    ["t", 4.5, 17.6, "Klammer am Ziel? Sideout bestätigt"]
  ]}
},
{
  id: "sv-doppelangriff", t: "Doppelangriff", p: "schwer", int: 3, min: [15, 20], sp: [6, 12], n: 1,
  th: ["angriff", "annahme", "block", "konter"],
  kurz: "Ein Angreifer greift zweimal hintereinander an: einmal nach der Annahme, einmal nach Block und Abwehr.",
  ziel: "Die Annahme gemeinsam organisieren und danach schnell in die Startposition Angriff kommen.",
  ablauf: [
    "Gruppen zu 6 Spielern.",
    "1. Ball: Aufschlag auf den Angreifer oder den Mitspieler daneben. Annahme ins Haus, der Angreifer läuft sofort in die Startposition Angriff.",
    "Zuspiel auf den Angreifer, Angriff. Danach geht der Angreifer in die Grundposition Block, die anderen zwei in die Grundposition Abwehr.",
    "2. Ball: Ein Spieler auf der anderen Seite schlägt einen Selbstangriff auf den Abwehrspieler.",
    "Der Angreifer blockt und löst sofort in die Startposition Angriff. Abwehr, Zuspiel, zweiter Angriff.",
    "Nach den zwei Bällen kommt der nächste Angreifer. Nach 4 mal 2 Bällen wechseln die Duos die Aufgaben."
  ],
  punkte: [
    "Eine klare Organisation: Jeder weiss, welche Rolle er hat.",
    "Kurze Absprachen zwischen den Bällen.",
    "In beiden Situationen so schnell wie möglich in die Startposition Angriff."
  ],
  fehler: [],
  fr: [
    "Was könnt ihr vor der Annahme tun, um die Chance auf eine gute Annahme zu erhöhen?",
    "Welche Bewegungsabläufe helfen dir, in beiden Situationen aus einer guten Position anzugreifen?",
    "Wie kommst du in beiden Situationen möglichst schnell in die Startposition Angriff, und warum ist das wichtig?"
  ],
  leichter: "Aufschlag als Wurf, Wurf statt Selbstangriff.",
  schwerer: "Angriff von Position 2 statt Position 4.",
  material: "Bälle beim Aufschläger und beim Selbstangreifer.",
  coach: "Am Montag (1 Netz) wechseln die zwei Gruppen nach 8 Bällen. Am Mittwoch eine Gruppe pro Netz.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-das-spiel-gemeinsam-organisieren-doppelangriff/",
  anp: "Original mit Längsnetz. Bei euch am normalen Netz, am Mittwoch eine Gruppe pro Netz.",
  sk: { v: [-1.2, 19.2], el: [
    ["p", 1.5, -0.6, "S"], ["p", 1.8, 7, "G"],
    ["p", 1.6, 14.6, "A"], ["p", 4, 15.2, "X"], ["p", 7.4, 16.2, "Z"], ["p", 1.2, 18.7, "A"],
    ["a", "auf", 1.5, -0.1, 1.7, 14.1, 0.4], ["a", "lauf", 1.4, 14.1, 0.3, 11.6, 0.4],
    ["a", "lauf", 7.4, 15.7, 6.5, 10.4, 0], ["a", "ang", 2.2, 7.4, 3.8, 14.6, 0],
    ["t", 5.6, 6.8, "2. Ball: Selbstangriff"]
  ]}
},
{
  id: "sv-wash-around", t: "Wash-Game: Around the World", p: "spiel", int: 3, min: [20, 25], sp: [12, 14], n: 1,
  th: ["sideout", "konter", "rotation"],
  kurz: "6 gegen 6. Wer zwei Ballwechsel am Stück gewinnt (Aufschlag und Freeball), rotiert. Wer zuerst einmal ganz herum ist, gewinnt.",
  ziel: "Das Spiel in Abwehr und Annahme gemeinsam organisieren.",
  ablauf: [
    "Der Trainer bestimmt die Startrotation.",
    "Aufschlag Team 2 auf Team 1, der Ballwechsel wird ausgespielt.",
    "Freeball vom Trainer auf das Team, das den ersten Ballwechsel gewonnen hat.",
    "Danach Aufschlag Team 1 auf Team 2, dann Freeball auf das Team, das den letzten Ballwechsel gewonnen hat.",
    "Wer zwei Ballwechsel am Stück gewinnt (Aufschlag und Freeball), darf rotieren. Bei 1:1 passiert nichts, es geht von vorn los.",
    "Wer zuerst 6 Mal rotiert hat, gewinnt den Satz.",
    "Neue Startrotation nach jedem Satz."
  ],
  wertung: [
    ["Rotieren", "Zwei Ballwechsel am Stück gewonnen."],
    ["Satz", "Als Erster 6 Mal rotiert."]
  ],
  punkte: [
    "Eine klare Spielorganisation hilft, die Aufgaben zu lösen.",
    "Jeder weiss, welche Rolle er in Annahme und Abwehr hat.",
    "Kurze Absprachen zwischen den Ballwechseln."
  ],
  fehler: [],
  fr: [
    "Wie könnt ihr euch in der Annahme organisieren?",
    "Wie könnt ihr Missverständnisse in der Abwehr vermeiden?"
  ],
  leichter: "Wurf statt Aufschlag und Freeball.",
  schwerer: "Drei Ballwechsel: Aufschlag und je ein Downball pro Seite. Wer 2:1 gewinnt, bekommt einen Big-Point. Zwei Big-Points: rotieren. Bei 3:0 sofort rotieren.",
  material: "Bälle beim Trainer.",
  coach: "Ähnlich wie das Doppelpunkt-Spiel, aber mit Rotation als Belohnung. So kommt jede Rotation dran.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-das-spiel-gemeinsam-organisieren-wash-game-around-the-world/",
  anp: "Unverändert übernommen.",
  sk: { v: [-1.2, 18.8], el: [
    ["p", 1.5, 3.5, "G"], ["p", 4.5, 4.2, "G"], ["p", 7.5, 3.5, "G"], ["p", 1.5, 7.8, "G"], ["p", 4.5, 7.8, "G"], ["p", 7.5, 7.8, "G"],
    ["p", 1.6, 14.4, "A"], ["p", 4.5, 15.4, "L"], ["p", 7.4, 14.4, "A"], ["p", 4.5, 10.8, "M"], ["p", 7.6, 11.4, "D"], ["p", 6.6, 10.2, "Z"],
    ["p", 3, -0.6, "S"], ["p", 9.9, 6.5, "T"],
    ["a", "auf", 3, -0.1, 1.6, 13.9, 0], ["a", "wurf", 9.7, 6.9, 2.2, 13.6, 0],
    ["t", 4.5, 17.6, "2 am Stück = rotieren"]
  ]}
},
{
  id: "sv-speedgame", t: "Speedgame", p: "spiel", int: 3, min: [15, 20], sp: [6, 16], n: 1,
  th: ["annahme", "aufschlag", "sideout"],
  kurz: "2 gegen 2 auf dem halben Feld. Wer punktet, wechselt sein Duo aus und schlägt sofort auf.",
  ziel: "Den ersten Ball hoch ins Haus spielen.",
  ablauf: [
    "Feld der Länge nach halbieren. Zwei Teams mit je 3 oder 4 Spielern, je 2 auf dem Feld.",
    "Aufschlag auf Team 1, der Ballwechsel wird ausgespielt.",
    "Punkt für Team 1: Das wartende Duo von Team 1 kommt rein und schlägt sofort auf. Team 2 bleibt drin, höchstens 3 Ballwechsel lang.",
    "Punkt für Team 2: Dasselbe umgekehrt.",
    "Hoher Rhythmus: Der nächste Aufschlag kommt sofort.",
    "Nach jedem Satz innerhalb des Teams neue Duos bilden."
  ],
  punkte: [
    "Ball möglichst früh treffen und aktiv aus einer stabilen Position spielen.",
    "Lieber seitlich und stabil annehmen als frontal und in Bewegung.",
    "Hoch ins Haus, damit der Partner alle Optionen hat."
  ],
  fehler: [],
  fr: [
    "Welches ist die ideale Startposition in der Annahme?",
    "Wie gelingt die Annahme ins Haus?",
    "Weshalb ist es so wichtig, ins Haus anzunehmen?"
  ],
  leichter: "Den zweiten Ballkontakt fangen und werfen.",
  schwerer: "Aus der Annahme muss der zweite Kontakt ein Angriff sein.",
  material: "Hütchen oder Leine für die Feldteilung.",
  coach: "Mit 3 Spielern pro Team wechselt nach dem Punkt nur der Aufschläger aus.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-mit-der-annahme-das-offensivspiel-bestmoeglich-einleiten-speedgame/",
  anp: "Original 2 gegen 2 im Beachfeld mit Teams zu 4. Bei euch auf dem halben Hallenfeld, zwei Felder pro Netz, Teams zu 3 oder 4.",
  sk: { v: [-1.2, 19.2], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 2.25, -0.6, "S"], ["p", 1.2, 4, "G"], ["p", 3.3, 4, "G"],
    ["p", 1.2, 14, "X"], ["p", 3.3, 14, "X"], ["p", 1.2, 18.8, "X"], ["p", 3.3, 18.8, "X"],
    ["a", "auf", 2.25, -0.1, 1.3, 13.5, 0.5], ["a", "pass", 1.3, 13.5, 2.4, 11, 0.4],
    ["t", 6.75, 13.5, "2. Feld"]
  ]}
},
{
  id: "sv-jubel-3gegen3", t: "Jubelnd zum Sieg im 3 gegen 3", p: "spiel", int: 2, min: [12, 20], sp: [6, 12], n: 1,
  th: ["kopf", "spass", "eigenfehler"],
  kurz: "3 gegen 3 auf dem halben Feld. Ein Punkt zählt nur, wenn das ganze Team danach sein Jubelritual macht.",
  ziel: "Als Team positive Energie auf dem Feld erzeugen.",
  ablauf: [
    "Feld der Länge nach halbieren, zwei Felder pro Netz. 2 Teams zu 3, einer steht hinten.",
    "Jedes Team legt vorher ein kurzes Jubelritual fest.",
    "Aufschlag auf das andere Team, Annahme, Zuspiel, Angriff. Der Ballwechsel wird ausgespielt.",
    "Der nächste Aufschlag kommt von dort, wo der Ball liegt.",
    "Der Punkt zählt nur, wenn alle Spieler des punktenden Teams zusammenkommen und ihr Jubelritual machen.",
    "Zählen: 5 Linien zwischen Mittellinie und Grundlinie. Jedes Team schiebt seinen Zähler (zum Beispiel ein Hütchen) nach jedem Punkt eine Linie weiter. Wer zuerst die Grundlinie erreicht, gewinnt den Satz.",
    "Zwei Gewinnsätze. Nach jeder Netzüberquerung auf der eigenen Seite rotieren. Nach dem Spiel neue Teams."
  ],
  wertung: [
    ["+1 Linie", "Punkt mit Jubelritual."],
    ["0", "Punkt ohne gemeinsames Jubelritual."]
  ],
  punkte: [
    "Volleyball lebt von Emotionen: verbal und ohne Worte kommunizieren.",
    "Gegenseitig anspornen und positiv bestärken.",
    "Sich helfen, die Emotionen zu regulieren, auch nach einem Fehler."
  ],
  fehler: [],
  fr: [
    "Wie wollt ihr den Punkt feiern?",
    "Wie erzielst du am ehesten einen Punkt?"
  ],
  leichter: "Nur zwei Kontakte: Annahme, dann fängt ein Mitspieler und schlägt den Ball aus dem Selbstzuspiel übers Netz.",
  schwerer: "Normaler Aufschlag statt Wurf, Angriff nur mit Sprung.",
  material: "Hütchen als Zähler, Hütchen oder Leine für die Feldteilung.",
  coach: "Gut für den Anfang oder nach einem harten Block. Kurz halten.",
  q: "https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-als-team-positive-energie-erzeugen-jubelnd-zum-sieg-im-33/",
  anp: "Original für Kinder mit Kids-Volley-Ball, Aufschlag als Wurf und gefangenem zweiten Ball. Bei euch mit normalem Ball und drei Kontakten (im Original die schwere Stufe). Die Kinderform steht unter Leichter.",
  sk: { v: [-1.2, 18.8], el: [
    ["l", 4.5, -0.3, 4.5, 18.3],
    ["p", 2.25, 3.2, "G"], ["p", 1.2, 7.4, "G"], ["p", 3.3, 7.4, "G"],
    ["p", 1.2, 10.8, "X"], ["p", 3.3, 10.8, "X"], ["p", 2.25, 14.6, "X"],
    ["a", "auf", 2.25, 2.7, 2.2, 14.1, 0.6],
    ["k", -0.8, 10.8], ["k", -0.8, 12.6], ["k", -0.8, 14.4], ["k", -0.8, 16.2], ["k", -0.8, 18],
    ["t", 2.25, 17.6, "Zähler: 5 Linien"], ["t", 6.75, 13.5, "2. Feld"]
  ]}
}
];

// Vorlagen: Liste von [Übungs-id oder "pause", Minuten]
const VORLAGEN = [
  { id: "mittwoch", t: "Mittwoch vor dem Spiel", info: "2 Netze · spielnah, hohe Intensität", n: 2, b: [
    ["schattenduell", 6], ["zirkel-schulter-rumpf", 9], ["einspielen-dreier", 10], ["pause", 2],
    ["annahme-zielzone", 15], ["sideout-konto", 24], ["pause", 3], ["plan-b", 21], ["pause", 3],
    ["problem-rotation", 20], ["auslaufen-ein-satz", 7]
  ]},
  { id: "montag", t: "Montag Technik", info: "1 Netz · viele Wiederholungen, wenig Sprünge", n: 1, b: [
    ["ballklau-fangis", 6], ["mobi-flow", 10], ["pepper", 9], ["pause", 2],
    ["aufschlag-zonen", 12], ["annahme-zielzone", 15], ["zuspiel-bewegung", 12], ["pause", 2],
    ["hinterfeld-freeball", 18], ["pause", 2], ["kleinfeld-3gegen3", 26], ["auslaufen-ein-satz", 6]
  ]},
  { id: "wenig", t: "Wenig Leute", info: "6 bis 8 Spieler · 1 Netz · Kleinfeld", n: 1, b: [
    ["ballklau-fangis", 7], ["zirkel-schulter-rumpf", 9], ["pepper", 10], ["pause", 2],
    ["annahme-zielzone", 15], ["zuspiel-bewegung", 12], ["pause", 2], ["plan-b", 22], ["pause", 3],
    ["kleinfeld-3gegen3", 30], ["auslaufen-ein-satz", 8]
  ]},
  { id: "block-abwehr", t: "Block, Abwehr, Konter", info: "1 Netz · Breakpunkte machen", n: 1, b: [
    ["netz-staffel", 7], ["landen-lernen", 9], ["angriff-zwei-reihen", 10], ["pause", 2],
    ["block-schritte", 12], ["abwehr-kasten", 14], ["pause", 2], ["block-zu-angriff", 14],
    ["free-down-lesen", 18], ["pause", 3], ["hinterfeld-doppelt", 22], ["cooldown-schulter-huefte", 7]
  ]},
  { id: "vor-spiel", t: "Rotation und Satzende", info: "1 Netz · spielnah vor dem Wochenende", n: 1, b: [
    ["ballklau-fangis", 6], ["mobi-flow", 9], ["aufschlag-annahme-einspielen", 10], ["angriff-zwei-reihen", 12], ["pause", 2],
    ["aufschlag-gegen-annahme", 20], ["pause", 3], ["rotations-check", 25], ["pause", 2],
    ["satzende", 22], ["auslaufen-ein-satz", 9]
  ]},
  { id: "sehr-wenig", t: "Ganz wenig Leute", info: "4 bis 5 Spieler · 1 Netz · 2 gegen 2", n: 1, b: [
    ["reaktionsstarts", 8], ["hueft-rumpf-band", 10], ["zuspiel-dreieck", 8], ["pause", 2],
    ["butterfly", 12], ["aufschlag-belastung", 12], ["pause", 2], ["naht-annahme", 15], ["pause", 3],
    ["zwei-gegen-zwei", 40], ["pass-kreis", 8]
  ]},
  { id: "angriff-plan-b", t: "Angriff und Plan B", info: "1 Netz · Hinterfeld und schwierige Bälle", n: 1, b: [
    ["netzball", 10], ["partner-stabi", 9], ["anlauf-rhythmus", 8], ["pause", 2],
    ["hinterfeld-hochball", 14], ["blockout-tool", 18], ["pause", 2],
    ["hinterfeldangriff", 20], ["pause", 2], ["aufholjagd", 25], ["dehnen-boden", 10]
  ]}
];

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
  id: "kleinfeld-3gegen3", t: "Kleinfeld 3 gegen 3", p: "spiel", int: 2, min: [15, 25], sp: [6, 12], n: 1,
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
  ]}
];

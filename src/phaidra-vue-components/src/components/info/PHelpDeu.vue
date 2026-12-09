<template>
  <div>
    <h2>User Guide PHAIDRA</h2>
    <p>v01_1, September 2026</p>

    <h3>Impressum</h3>
    <p><strong>Autorin</strong><br />Victoria Eisenheld<br />Team Forschungsdatenmanagement, Forschungs- und Publikationsservices, Universitätsbibliothek, Universität Wien</p>
    <p><strong>Redaktion, technische Mitarbeit und englische Übersetzung</strong><br />Asmus Böhm<br />Team Forschungsdatenmanagement, Forschungs- und Publikationsservices, Universitätsbibliothek, Universität Wien</p>
    <p><strong>Fachliche Rückmeldungen und Review</strong><br />IT-Support for Research, Zentraler Informatikdienst, Universität Wien<br />Center for Teaching and Learning, Studienservice und Lehrwesen, Universität Wien<br />Forschungs- und Publikationsservices, Universitätsbibliothek, Universität Wien</p>
    <p><strong>Herausgeber</strong><br />Universität Wien<br />Universitätsbibliothek<br />Forschungs- und Publikationsservices</p>
    <p><strong>Titel</strong><br />PHAIDRA User Guide</p>
    <p><strong>Version</strong><br />Version 1.1 – September 2026</p>
    <p><strong>Lizenz</strong><br />Dieses Werk ist lizenziert unter der Creative Commons Namensnennung 4.0 International Lizenz (CC BY 4.0) <a href="https://creativecommons.org/licenses/by/4.0/">https://creativecommons.org/licenses/by/4.0/</a>.</p>


    <h3>Über diesen Guide</h3>
    <p>Dieser User Guide bietet eine umfassende Einführung in die Nutzung von PHAIDRA, einem institutionellen Repositorium für Forschungsdaten und digitale Bestände.</p>
    <p>Er richtet sich an alle Personen, die PHAIDRA zum Speichern, Beschreiben, Organisieren und Bereitstellen digitaler Objekte nutzen möchten.</p>
    <p>Der Guide behandelt die zentralen Funktionen von PHAIDRA, darunter Suche, Upload, Metadaten, Zugangsberechtigungen, Collections, Objektlisten und weitere Werkzeuge zur Verwaltung digitaler Inhalte. Er ist sowohl als Schritt-für-Schritt-Anleitung für neue Nutzer*innen als auch als Nachschlagewerk für fortgeschrittene Anwender*innen konzipiert.</p>
    <p>Die Kapitel können unabhängig voneinander genutzt werden. Je nach Fragestellung ist es daher nicht erforderlich, den gesamten Guide von Anfang bis Ende zu lesen.</p>
    <p>Einzelne Funktionen oder Benutzeroberflächen können in verschiedenen PHAIDRA-Instanzen abweichen.</p>

    <h4>Versionshistorie</h4>
    <div>
      <v-table density="compact">
        <thead>
          <tr><th>Version</th><th>Datum</th><th>Änderungen</th></tr>
        </thead>
        <tbody>
          <tr><td>1.1</td><td>September 2026</td><td>Ergänzung der Beschreibung von Suchoperatoren und Platzhaltern in Kapitel 4.1 Suche in PHAIDRA.</td></tr>
          <tr><td>1.0</td><td>Juni 2026</td><td>Erstveröffentlichung des PHAIDRA User Guides.</td></tr>
        </tbody>
      </v-table>
    </div>

    <!-- 1 -->
        <v-row>
      <v-col cols="12" md="3">
        <p-help-chapter-nav />
      </v-col>
      <v-col cols="12" md="9" class="px-3">
        <section v-show="isChapter('s1')">
        <h2 id="s1">1. Über PHAIDRA</h2>

            <h3>1.1. Was ist PHAIDRA?</h3>
            <p>PHAIDRA (Permanent Hosting, Archiving and Indexing of Digital Resources and Assets) ist ein institutionelles Repositorium für Forschungsdaten und digitale Bestände. Es dient dazu, digitale Inhalte sicher zu speichern, auffindbar zu machen und langfristig zu archivieren.</p>
            <p><strong>Zentrale Merkmale des Repositoriums</strong></p>
            <ul>
              <li>Langzeitarchivierung von digitalen Objekten,</li>
              <li>persistente Identifikatoren (Handle, optional DOI) zur dauerhaften Auffind- und Zitierbarkeit,</li>
              <li>offene und geschlossene Publikationsoptionen der Primärdaten,</li>
              <li>Unterstützung vielfältiger Dateitypen und Datenmodelle,</li>
              <li>metadatenbasierte Beschreibung mit kontrollierten Vokabularen,</li>
              <li>Unterstützung offener Lizenzierung.</li>
            </ul>
            <p>PHAIDRA basiert auf der Open-Source-Software Fedora.</p>

            <h3>1.2. Wozu dient PHAIDRA?</h3>
            <p>Mit PHAIDRA können Benutzer*innen digitale Objekte organisieren, archivieren, referenzieren, zitierbar machen, publizieren und teilen (öffentlich oder eingeschränkt).</p>
            <p><strong>Typische Einsatzszenarien</strong></p>
            <ul>
              <li>Publikation und Archivierung von Forschungsoutput aller Disziplinen,</li>
              <li>Publikation und Archivierung von digitalisierten Sammlungen oder Objekten des kulturellen Erbes,</li>
              <li>Teilen von Lehr- und Lernmaterialien,</li>
              <li>Archivierung von Medienobjekten (Fotos, Videos, Audio) und Websites.</li>
            </ul>
            <p>Wichtig: PHAIDRA ist nicht für das Archivieren sensibler oder vertraulicher Daten geeignet.</p>

            <h3>1.3. Welche Daten können in PHAIDRA gespeichert werden – und welche nicht?</h3>
            <p><strong>Geeignet für PHAIDRA</strong></p>
            <ul>
              <li>Daten, die für Forschung, Lehre oder Verwaltung relevant sind;</li>
              <li>Daten im Rahmen von (Forschungs-)Projekten;</li>
              <li>Daten, die öffentlich oder innerhalb bestimmter Gruppen zugänglich gemacht werden sollen;</li>
              <li>Daten, deren langfristige Speicherung und Verfügbarkeit sinnvoll oder notwendig ist;</li>
              <li>digitale oder digitalisierte Objekte, die zitierbar sein sollen (z.B. mittels Handle oder DOI).</li>
            </ul>
            <p><strong>Nicht geeignet für PHAIDRA</strong></p>
            <ul>
              <li>sensible personenbezogene Daten;</li>
              <li>vertrauliche Daten (vertraglich, ethisch oder rechtlich eingeschränkt);</li>
              <li>interne oder sicherheitssensitive Dokumente;</li>
              <li>Daten, die noch intensiv bearbeitet (bereinigt, aktualisiert, ergänzt, erweitert etc.) werden;</li>
              <li>Daten, die nicht langfristig archiviert werden sollen.</li>
            </ul>
            <p>Hinweis: Wenn Zweifel bestehen, wenden Sie sich gerne an den Support Ihres Repositoriums.</p>

            <h3>1.4. Wer kann PHAIDRA zu welchen Bedingungen nutzen?</h3>
            <p><strong>Zielgruppe</strong></p>
            <p>Wer PHAIDRA zu welchen Bedingungen (z.B. Kosten oder Speicherplatzbegrenzung) nutzen kann, entscheidet die Institution, die das Repositorium betreibt. Für das Hochladen von Daten ist ein aktiver Account erforderlich (siehe Kapitel 2 Login und Startseite).</p>
            <p><strong>Ownership</strong></p>
            <p>Jedes in PHAIDRA hochgeladene digitale Objekt hat eine*n Eigentümer*in (Owner). Der Owner ist verantwortlich für die Richtigkeit und Aktualität der Metadaten, die Wahl der Lizenz, die Vergabe und Pflege von Zugangsberechtigungen.</p>
            <p><strong>Ablauf des Accounts und Übertragung des Ownerships</strong></p>
            <p>Wenn der individuelle Account eines Owners von Objekten in PHAIDRA abläuft (z. B. beim Verlassen der Institution), bleiben die zugehörigen Objekte weiterhin in PHAIDRA verfügbar. Sie können jedoch nicht mehr mit diesem Account verwaltet werden – dies betrifft das Bearbeiten von Metadaten und Zugangsberechtigungen sowie die Versionierung von Dateien. Wenn die Objekte auch künftig gepflegt oder aktualisiert werden sollen, gibt es zwei empfohlene Vorgehensweisen:</p>
            <ul>
              <li>Verwendung eines Service-Accounts für Uploads (siehe Kapitel 2 Login und Startseite → 2.1.) oder</li>
              <li>Übertragung des Ownerships an eine*n andere*n Benutzer*in mit gültigem Account.</li>
            </ul>
            <p>Die Übertragung des Ownerships muss beim Support Ihres Repositoriums beantragt werden.</p>
            <p>Wichtig: Bitte wenden Sie sich für die Übertragung des Ownerships vor dem Verlassen der Institution an den Support, solange Ihr Account noch aktiv ist, damit die Übertragung rechtzeitig organisiert werden kann.</p>
            <p><strong>Ersetzen/Versionieren von Dateien</strong></p>
            <p>In PHAIDRA gespeicherte Dateien können von den Ownern nicht selbständig ersetzt oder überschrieben werden. Um eine neue Version eines Objekts zu veröffentlichen, können Benutzer*innen eine neue Datei als separates Objekt hochladen und mit dem vorherigen Objekt verknüpfen (siehe Kapitel 8 Objekte nachträglich bearbeiten → 8.3.). In Ausnahmefällen (z.B. nicht funktionierende Datei) kann das Ersetzen beim Support Ihres Repositoriums beantragt werden.</p>
            <p><strong>Löschen von Dateien</strong></p>
            <p>Im Allgemeinen können in PHAIDRA hochgeladene Objekte nicht gelöscht werden. Grund: Jedes Objekt erhält einen persistenten Identifikator, dieser darf nicht ins Leere führen. In begründeten Ausnahmefällen (z.B. rechtliche Probleme, sensible Inhalte) kann ein Löschantrag an den Support Ihres Repositoriums gestellt werden.</p>
            <p>Weitere Informationen finden Sie in den Nutzungsbedingungen und der Policy Ihres Repositoriums.</p>

            <h3>1.5. Was bietet PHAIDRA im Vergleich zu anderen Systemen?</h3>
            <p>Informationen zu anderen Repositorien und RDM-Services, zur Dauer der Verfügbarkeit der Daten und zum Speicherort finden Sie in den Nutzungsbedingungen und der Policy Ihres Repositoriums.</p>

            <h3>1.6. Wo erhalte ich Hilfe zu PHAIDRA?</h3>
            <p>Wenn Sie Fragen zu PHAIDRA haben, die im vorliegenden User Guide nicht beantwortet werden, oder wenn technische bzw. organisatorische Probleme auftreten, wenden Sie sich bitte an den Support Ihres Repositoriums.</p>

            <!-- 2 -->

        </section>

        <section v-show="isChapter('s2')">
        <h2 id="s2">2. Login und Startseite</h2>

            <h3>2.1. Anmeldung und Accounts</h3>
            <p>Der Zugriff auf PHAIDRA erfolgt über die Weboberfläche.</p>
            <p>Eine Anmeldung bei PHAIDRA ist nur notwendig, wenn man Dateien hochladen, digitale Objekte organisieren (z.B. Collections erstellen), Zugangsberechtigungen zu Objekten anpassen oder Metadaten bearbeiten möchte. Für die reine Nutzung zum Suchen, Ansehen und Herunterladen öffentlich zugänglicher Objekte ist kein Login notwendig.</p>
            <p>Um sich bei PHAIDRA anzumelden, klicken Sie in der Navigationsleiste auf den Reiter Anmelden.</p>
            <p><strong>Anmeldungstypen</strong></p>
            <p>Welche Arten von Zugängen zur Verfügung stehen, hängt vom Repositorium ab. Üblich sind:</p>
            <ul>
              <li><strong>Individueller Account</strong><br />Damit werden Objekte personengebunden verwaltet.</li>
              <li><strong>Service-Account</strong><br />Empfohlen für Teams, Arbeitsgruppen und Projekte. Damit können mehrere Personen denselben Account nutzen und alle Teammitglieder können neue Dateiversionen hochladen, Zugangsberechtigungen verwalten, Metadaten bearbeiten, Collections pflegen usw. Die Verwaltung von Objekten bleibt auch dann möglich, wenn einzelne Personen die Institution verlassen und ihre Accounts ablaufen. Projektdaten oder digitale Sammlungen bleiben damit langfristig betreut und editierbar, Verantwortlichkeiten können im Team geteilt werden.</li>
            </ul>

            <h3>2.2. Abmeldung</h3>
            <p>Um sich von PHAIDRA abzumelden, klicken Sie in der Navigationsleiste auf den Reiter Abmelden.</p>
            <p>Hinweis: Für einen vollständigen Logout wird empfohlen, anschließend auch das Browserfenster zu schließen, insbesondere bei der Nutzung von gemeinsam verwendeten oder öffentlichen Rechnern.</p>

            <h3>2.3. Startseite vor dem Login</h3>
            <p>Die Startseite von PHAIDRA unterscheidet sich leicht, je nachdem ob man angemeldet ist oder nicht. Ohne Anmeldung dient PHAIDRA primär als Recherchesystem. Die Startseite beinhaltet dann folgende Bereiche:</p>
            <ul>
              <li><strong>Suchleiste (zentral)</strong><br />Ermöglicht eine direkte Suche nach digitalen Objekten und die Verwendung diverser Filter.</li>
              <li><strong>Navigationsleiste (oberhalb der Suchleiste)</strong><br />Enthält die Reiter Suche, Hilfe, Anmelden.</li>
              <li><strong>Featured Collections (unterhalb der Suchleiste)</strong><br />Präsentiert ausgewählte Collections (Sammlungen digitaler Objekte). Benutzer*innen können die Collections direkt öffnen, durchblättern und die enthaltenen Objekte ansehen.</li>
              <li><strong>Kontakt- und Info-Bereich (rechts)</strong><br />Zeigt Kontaktinformationen sowie Links zu weiteren Informationen über das Repositorium.</li>
            </ul>

            <h3>2.4. Startseite nach erfolgreichem Login</h3>
            <p>Nach erfolgreicher Anmeldung stehen den Benutzer*innen weitere Reiter in der Navigationsleiste zur Verfügung:</p>
            <p><strong>Hochladen</strong><br />Neues Objekt erstellen und hochladen (nähere Informationen siehe Kapitel 6 Objekte erstellen)</p>
            <p><strong>Meine Objekte</strong><br />Zugriff auf selbst hochgeladene Objekte (nähere Informationen siehe Kapitel 8 Objekte nachträglich bearbeiten)</p>
            <p><strong>Objektlisten</strong><br />Zugriff auf selbst erstellte Suchlisten (nähere Informationen siehe Kapitel 10 Objektlisten)</p>
            <p><strong>Gruppen</strong><br />Zugriff auf selbst erstellte Benutzer*innen-Gruppen (nähere Informationen siehe Kapitel 11 Gruppen)</p>
            <p><strong>Vorlagen</strong><br />Zugriff auf selbst erstellte Metadatenvorlagen (nähere Informationen siehe Kapitel 6 Objekte erstellen → 6.3.)</p>

            <!-- 3 -->

        </section>

        <section v-show="isChapter('s3')">
        <h2 id="s3">3. Objekttypen in PHAIDRA</h2>
            <p>In PHAIDRA können verschiedene Arten digitaler Objekte gespeichert und veröffentlicht werden. Der Objekttyp bestimmt, wie Dateien oder Inhalte im Repositorium strukturiert, angezeigt und verwaltet werden.</p>
            <p>PHAIDRA unterscheidet fünf zentrale Objekttypen:</p>
            <ul>
              <li>Einzelobjekt – eine Datei,</li>
              <li>Archivordner – ein Paket aus mehreren Dateien,</li>
              <li>Collection – eine strukturelle Gruppierung von digitalen Objekten,</li>
              <li>Container – eine kontextgebundene Einheit aus mehreren digitalen Objekten,</li>
              <li>Resource – ein externer Link als digitales Objekt.</li>
            </ul>
            <p>Im Folgenden werden diese Typen detailliert beschrieben.</p>

            <h3>3.1. Einzelobjekt</h3>
            <p>Ein Einzelobjekt besteht aus genau einer Datei, die mit Metadaten beschrieben und mit einem persistenten Identifikator (Handle und optional DOI) versehen wird. Dabei kann es sich um eine Text-, Bild-, Audio- oder Videodatei handeln, sowie jede andere Datei, die für sich allein steht.</p>
            <p><strong>Wann ist ein Einzelobjekt sinnvoll?</strong></p>
            <ul>
              <li>Die Datei ist ein abgeschlossenes Werk.</li>
              <li>Keine weiteren Dateien gehören untrennbar dazu.</li>
              <li>Eine einzelne Vorschau (mittels Text-, Bild-, Audio-, Video-Viewer) ist ausreichend.</li>
              <li>Das Objekt soll eindeutig zitierbar sein (ein Identifikator pro Datei).</li>
            </ul>
            <p><strong>Verwandte digitale Objekte organisieren</strong></p>
            <p>Wenn mehrere Einzelobjekte inhaltlich zusammengehören, können sie in Collections organisiert werden, z. B.:</p>
            <ul>
              <li>Präsentationsfolien oder Videoaufzeichnungen einer Konferenz,</li>
              <li>verschiedene Ergebnisse eines Forschungsprojekts,</li>
              <li>mehrere Digitalisate aus einer Sammlung,</li>
              <li>thematisch verbundene Lehrmaterialien.</li>
            </ul>
            <p>Collections strukturieren Einzelobjekte, ohne deren Identität zu verändern (siehe Kapitel 3 Objekttypen in PHAIDRA → 3.3.).</p>
            <p>Eine Anleitung zum Erstellen einzelner digitaler Objekte finden Sie in Kapitel 6 Objekte erstellen → 6.2. Informationen zu Dateiformaten finden Sie in Kapitel 6 Objekte erstellen → 6.1.2. und 6.2.1.1.</p>

            <h3>3.2. Archivordner</h3>
            <p>Ein Archivordner enthält mehrere Dateien in einem einzigen Paket. Typische Formate: ZIP, TAR, TGZ, 7Z.</p>
            <p><strong>Typische Nutzungsszenarien</strong></p>
            <ul>
              <li>Forschungsdatenordner (Messdaten + Skripte + Dokumentation);</li>
              <li>Projektverzeichnisse mit Unterordnern;</li>
              <li>komplexe Datensätze, die nur gemeinsam sinnvoll nutzbar sind;</li>
              <li>Dateien, die nicht einzeln dargestellt werden sollen (z. B. Rohdaten eines 3D-Modells);</li>
              <li>Softwarepakete, Simulationsergebnisse und technische Datenpakete.</li>
            </ul>
            <p><strong>Eigenschaften von Archivordnern</strong></p>
            <ul>
              <li>Ein einziges PHAIDRA-Objekt wird erstellt; der Archivordner wird vollständig hochgeladen.</li>
              <li>Der Archivordner erhält einen persistenten Identifikator; die enthaltenen Dateien nicht.</li>
              <li>Lizenz- und Zugangsrechte gelten für den gesamten Archivordner.</li>
              <li>Interne Ordnerstruktur bleibt vollständig erhalten.</li>
              <li>Keine Vorschau der enthaltenen Dateien in PHAIDRA.</li>
              <li>Interessierte Benutzer*innen müssen den gesamten Archivordner herunterladen und lokal entpacken.</li>
            </ul>
            <p>Eine Anleitung zum Hochladen von Archivordnern in PHAIDRA finden Sie in Kapitel 6 Objekte erstellen → 6.2.</p>

            <h3>3.3. Collection</h3>
            <p>Eine Collection ist ein strukturelles Objekt, das beliebige PHAIDRA-Objekte (sogenannte Mitglieder) zusammenfasst: Einzelobjekte, Archivordner, Container und andere Collections. Collections enthalten keine Dateien – sie funktionieren wie eine Klammer über digitale Objekte, die Dateien enthalten.</p>
            <p><strong>Typische Nutzungsszenarien</strong></p>
            <ul>
              <li>Gruppierung von Outputs eines Forschungsprojekts,</li>
              <li>Zusammenstellung von Lehr- und Lernmaterialien,</li>
              <li>thematische digitale Sammlungen,</li>
              <li>Präsentation heterogener Materialien im gemeinsamen Kontext.</li>
            </ul>
            <p><strong>Eigenschaften von Collections</strong></p>
            <ul>
              <li>Enthalten keine Dateien, nur Metadaten und Links.</li>
              <li>Können beliebige PHAIDRA-Objekte aufnehmen.</li>
              <li>Erhalten eigene Metadaten und persistente Identifikatoren.</li>
              <li>Zeigen die enthaltenen Objekte in einer Mitglieder-Liste.</li>
              <li>Objekte bleiben vollständig unabhängig (eigene Metadaten, Identifikatoren, Zugriffs- &amp; Lizenzangaben).</li>
              <li>Owner der Collection muss nicht Owner der enthaltenen Objekte sein.</li>
            </ul>
            <p>Eine Anleitung zur Arbeit mit Collections finden Sie in Kapitel 9 Collections.</p>

            <h3>3.4. Container</h3>
            <p>Ein Container besteht aus mehreren digitalen Objekten (sogenannte Mitglieder), die zusammen eine kontextuelle Einheit bilden. Die enthaltenen Objekte sind technisch eigenständige PHAIDRA-Objekte, werden aber nur im Rahmen des Containers in PHAIDRA dargestellt.</p>
            <p><strong>Typische Nutzungsszenarien</strong></p>
            <ul>
              <li>mehrseitige Dokumente, digitalisiert als einzelne Bildobjekte;</li>
              <li>mehrere Fotografien eines Objekts (Vorderseite, Rückseite, Details, etc.);</li>
              <li>Abschlussarbeiten mit Zusatzmaterial (PDF + Bilder + Datensätze).</li>
            </ul>
            <p><strong>Eigenschaften von Containern</strong></p>
            <ul>
              <li>Enthalten Metadaten und Links zu digitalen Objekten.</li>
              <li>Die in den Containern enthaltenen Objekte besitzen eigene Identifikatoren und Metadaten.</li>
              <li>Die Mitglieder der Container werden nicht in der Suche angezeigt.</li>
              <li>Nur der Container wird als disseminiertes Objekt wahrgenommen.</li>
              <li>Die Metadaten des Containers sind übergeordnet; die Mitglieder sollen nicht isoliert betrachtet werden.</li>
              <li>Zweck: Inhalte, die zusammen ein Werk bilden, als Einheit zu präsentieren.</li>
            </ul>
            <p>Container können nicht über das User Interface hochgeladen werden. Sie erfordern spezielle Templates oder technische Workflows und Unterstützung durch den Support Ihres Repositoriums.</p>

            <h3>3.5. Buch</h3>
            <p>Ein Buch-Objekt ist ein komplexes digitales Objekt zur Darstellung mehrseitiger Werke. Die Inhalte eines Buch-Objekts sind seitenweise organisiert und werden über einen speziellen Book Viewer dargestellt, der das Blättern durch die Seiten ermöglicht.</p>
            <p><strong>Typische Nutzungsszenarien</strong></p>
            <ul>
              <li>digitalisierte historische Bücher oder Manuskripte;</li>
              <li>mehrseitige archivalische Quellen;</li>
              <li>weitere umfangreiche Werke aus Bibliotheks- oder Sammlungskontexten.</li>
            </ul>
            <p><strong>Eigenschaften von Buch-Objekten</strong></p>
            <ul>
              <li>Erhalten einen eigenen persistenten Identifikator (PID); zusätzlich wird für jede einzelne Seite ein eigener PID vergeben.</li>
              <li>Das gesamte Buch wird in der Suche als Objekt angezeigt. Einzelne Seiten können über ihren PID direkt aufgerufen werden.</li>
              <li>Die Darstellung erfolgt über den Book Viewer, der Funktionen wie Blättern oder die Anzeige von Doppelseiten ermöglicht.</li>
              <li>In der Detailansicht wird außerdem ein Link zum IIIF-Manifest angezeigt. Dieses beschreibt die Struktur und Reihenfolge der Seiten eines digitalen Objekts und ermöglicht die Darstellung in IIIF-kompatiblen externen Viewern oder Anwendungen.</li>
              <li>Wenn zusätzlich OCR-Daten im ALTO-Format vorliegen, ist eine Volltextsuche innerhalb des Buches möglich. Treffer werden im Viewer hervorgehoben. In diesem Fall können die Inhalte des Buches auch über die Volltextsuche von PHAIDRA gefunden werden. Aufgrund der Größe der Daten kann die Durchsuchung jedoch technisch begrenzt sein.</li>
            </ul>
            <p>Bücher können nicht über das User Interface hochgeladen werden. Sie erfordern spezielle technische Workflows und Unterstützung durch den Support Ihres Repositoriums.</p>

            <h3>3.6. Resource</h3>
            <p>Ein Resource-Objekt enthält keine Datei, sondern präsentiert einen externen Link. Es ermöglicht, externe Inhalte als PHAIDRA-Objekte zu behandeln, inklusive Metadaten und persistenter Identifikatoren.</p>
            <p><strong>Typische Nutzungsszenarien</strong></p>
            <ul>
              <li>Verlinkung von Forschungsdaten auf externen Servern;</li>
              <li>Software-Repositories oder Dokumentationen;</li>
              <li>Inhalte, die aus rechtlichen Gründen nicht hochgeladen werden dürfen, aber zitierbar sein sollen.</li>
            </ul>
            <p><strong>Eigenschaften von Resource-Objekten</strong></p>
            <ul>
              <li>Enthalten ausschließlich URLs als digitalen Inhalt.</li>
              <li>Erhalten Metadaten und persistente Identifikatoren (Handle, optional DOI).</li>
              <li>Geeignet für Inhalte, die extern, stabil und langfristig verfügbar sind.</li>
              <li>Insbesondere geeignet für Inhalte auf eigener Infrastruktur (Media-Server, IIIF, institutionelle Speicher).</li>
            </ul>
            <p>Resource-Objekte können nicht über das User Interface hochgeladen werden. Sie erfordern spezielle technische Workflows und Unterstützung durch den Support Ihres Repositoriums.</p>

            <h3>3.7. Vergleich: Collection – Container – Buch – Resource</h3>
            <div>
              <v-table density="compact">
                <thead>
                  <tr><th>Merkmal</th><th>Collection</th><th>Container</th><th>Buch</th><th>Resource</th></tr>
                </thead>
                <tbody>
                  <tr><td>Dateiinhalte</td><td>keine (Mitglieder haben Dateien)</td><td>keine (Mitglieder haben Dateien)</td><td>Seiten enthalten Dateien; optional zusätzlich ein Gesamt-PDF des Buches</td><td>keine</td></tr>
                  <tr><td>Beinhaltet</td><td>Links zu Objekten</td><td>Links zu Objekten</td><td>strukturierte Seiten eines Werkes</td><td>externen Link (URL)</td></tr>
                  <tr><td>Mitglieder sichtbar in der Suche?</td><td>ja</td><td>nein</td><td>nein (nur Buch sichtbar)</td><td>–</td></tr>
                  <tr><td>Mitglieder eigenständig nutzbar?</td><td>ja</td><td>eingeschränkt / nicht vorgesehen</td><td>eingeschränkt (Seiten über PID erreichbar)</td><td>–</td></tr>
                  <tr><td>Upload via User Interface möglich?</td><td>ja</td><td>nein</td><td>nein</td><td>nein</td></tr>
                  <tr><td>Typische Nutzung</td><td>Gruppierung</td><td>einheitliches Werk</td><td>mehrseitige Werke</td><td>Einbindung externer Inhalte</td></tr>
                  <tr><td>Beispiel</td><td>Sammlung von Projektergebnissen</td><td>Vorder- und Rückseite einer Münze</td><td>digitalisiertes historisches Buch</td><td>externer Datensatz</td></tr>
                </tbody>
              </v-table>
            </div>

            <!-- 4 -->

        </section>

        <section v-show="isChapter('s4')">
        <h2 id="s4">4. Suchen, Finden und Objektansicht</h2>

            <h3>4.1. Suche in PHAIDRA</h3>
            <p>Die Suche in PHAIDRA ist zentral für die Auffindbarkeit digitaler Objekte. Sie ist ohne Login nutzbar.</p>
            <p><strong>Volltextsuche (derzeit in Entwicklung)</strong></p>
            <p>PHAIDRA verfügt seit Kurzem über eine Volltextsuche für PDF-Dateien. Diese Funktion befindet sich aktuell in der Test- und Weiterentwicklungsphase und ist daher noch eingeschränkt verfügbar.</p>
            <p>Derzeit gilt:</p>
            <ul>
              <li>Die Volltextsuche durchsucht ausschließlich den Textinhalt von PDF-Dateien.</li>
              <li>Es werden nur PDFs berücksichtigt, die seit Einführung der Volltextsuche hochgeladen wurden.</li>
              <li>Ältere Objekte sowie andere Dateiformate (z. B. Word-Dokumente, Bilder, Audio- oder Videodateien) werden nicht volltextlich durchsucht.</li>
            </ul>
            <p>Um die Volltextsuche zu aktivieren, muss der Button Volltextsuche unter der Suchleiste ausgewählt werden. Ist diese Option nicht aktiviert, erfolgt die Suche ausschließlich über Metadaten.</p>
            <p><strong>Metadatensuche</strong></p>
            <p>Unabhängig von der Volltextsuche basiert die Suche in PHAIDRA primär auf indexierten Metadatenfeldern. Daher ist eine aussagekräftige und sorgfältige Metadatenbeschreibung weiterhin entscheidend für die Auffindbarkeit digitaler Objekte. Mit anderen Worten: Durch eine sorgfältige Bearbeitung des Metadatenfeldes erhöhen Sie signifikant die Sichtbarkeit und dadurch den Wert Ihrer Uploads.</p>
            <p>PHAIDRA bietet keine erweiterte Suchmaske. Die Suche erfolgt über eine zentrale Suchleiste auf der Startseite sowie unter dem Reiter Suchen. Es können einzelne oder mehrere Suchbegriffe eingegeben und verschiedene Suchoperatoren verwendet werden.</p>
            <p>Bei der Eingabe mehrerer Suchbegriffe wird standardmäßig der Operator AND verwendet. Das bedeutet, dass nur Ergebnisse gefunden werden, die alle eingegebenen Begriffe enthalten. Die Groß- und Kleinschreibung sowie die Reihenfolge der Suchbegriffe haben keinen Einfluss auf die Suche.</p>
            <p>Folgende Operatoren und Platzhalter können verwendet werden:</p>
            <ul>
              <li><strong>AND – mehrere Begriffe müssen vorkommen</strong><br />Der Operator AND verknüpft zwei oder mehrere Suchbegriffe. Er ist der Standardoperator und muss daher nicht ausdrücklich eingegeben werden. Beispiel: Wien Universität entspricht einer Suche nach Wien AND Universität und findet Ergebnisse, in denen beide Begriffe vorkommen.</li>
              <li><strong>OR – mindestens einer der Begriffe muss vorkommen</strong><br />Mit OR können alternative Suchbegriffe miteinander verbunden werden. Beispiel: Klimawandel OR Klimaänderung findet Ergebnisse, die „Klimawandel“, „Klimaänderung“ oder beide Begriffe enthalten.</li>
              <li><strong>NOT – Begriffe ausschließen</strong><br />Mit NOT können Ergebnisse ausgeschlossen werden, die einen bestimmten Begriff enthalten. Beispiel: Donau NOT Wien findet Ergebnisse, die „Donau“, aber nicht „Wien“ enthalten.</li>
              <li><strong>"…" – nach einer Phrase suchen</strong><br />Mehrere Wörter können in Anführungszeichen gesetzt werden, um nach einer zusammenhängenden Wortfolge zu suchen. Beispiel: "Universität Wien" sucht nach Ergebnissen, in denen die Wörter als Phrase vorkommen.</li>
              <li><strong>* – beliebig viele Zeichen ersetzen</strong><br />Der Asterisk * kann als Platzhalter für beliebig viele Zeichen verwendet werden. Er kann am Anfang, am Ende oder innerhalb eines Suchbegriffs stehen. Beispiele: Forsch* findet Begriffe, die mit „Forsch“ beginnen, z. B. „Forschung“ oder „Forschungsdaten“. *daten findet Begriffe, die auf „daten“ enden, z. B. „Forschungsdaten“ oder „Messdaten“. Klima* findet beispielsweise „Klima“, „Klimawandel“ oder „Klimaforschung“. *universität* findet Begriffe, die „universität“ enthalten. Damit kann beispielsweise nach unterschiedlichen Wortformen, Zusammensetzungen oder Wortbestandteilen gesucht werden.</li>
              <li><strong>? – höchstens ein Zeichen ersetzen</strong><br />Das Fragezeichen ? kann am Anfang, am Ende oder innerhalb eines Suchbegriffs als Platzhalter für höchstens ein Zeichen verwendet werden. Beispiele: W?en kann beispielsweise „Wien“ finden. Dat? kann beispielsweise „Data“ oder „Date“ finden. ?and kann beispielsweise „Land“ oder „Rand“ finden.</li>
              <li><strong>Operatoren kombinieren</strong><br />Suchoperatoren, Platzhalter und Phrasen können miteinander kombiniert werden, um eine Suche gezielt einzugrenzen oder zu erweitern. Klammern können dabei verwendet werden, um mehrere Suchbedingungen zu gruppieren. Beispiel: ("Universität Wien" OR "University of Vienna") AND Forschungsdaten findet Ergebnisse zum Begriff „Forschungsdaten“, die außerdem entweder die Phrase „Universität Wien“ oder „University of Vienna“ enthalten.</li>
            </ul>

            <h3>4.2. Suchergebnisse sortieren und exportieren</h3>
            <p>Rechts neben der Suchleiste kann die Sortierreihenfolge der Ergebnisse eingestellt werden:</p>
            <ul>
              <li>A–Z,</li>
              <li>Z–A,</li>
              <li>1–9 (Upload-Datum aufsteigend),</li>
              <li>9–1 (Upload-Datum absteigend).</li>
            </ul>
            <p>Zwei weitere Funktionen stehen zur Verfügung:</p>
            <ul>
              <li>Link zur Suche erstellen,</li>
              <li>Suchergebnisse als CSV herunterladen.</li>
            </ul>

            <h3>4.3. Filtermöglichkeiten</h3>
            <p>Neben der Suchleiste stehen verschiedene Filter zur Verfügung, um Suchergebnisse weiter einzugrenzen.</p>
            <p><strong>Zugang</strong></p>
            <ul>
              <li>offen (öffentlich zugänglich),</li>
              <li>eingeschränkt (Dateien sind beschränkt; Metadaten sind dennoch sichtbar).</li>
            </ul>
            <p><strong>Typ</strong></p>
            <p>Hinweis: Viele Kategorien sind inhaltliche Zuordnungen, nicht technische Objekttypen. Technische Objekttypen sind in Kapitel 3 Objekttypen in PHAIDRA beschrieben. Beispiele: Eine Karte ist technisch meist ein Bild. Eine OER oder ein Lernobjekt kann jeder Dateityp sein. Container, Resource und Collection sind technische Objekttypen.</p>
            <p><strong>Größe</strong></p>
            <p>Dateigrößenfilter:</p>
            <ul>
              <li>&lt; 10 MB,</li>
              <li>10–50 MB,</li>
              <li>50–100 MB,</li>
              <li>100–200 MB,</li>
              <li>200–500 MB,</li>
              <li>500 MB–1 GB,</li>
              <li>&gt; 1 GB.</li>
            </ul>
            <p><strong>Barrierefreiheit</strong></p>
            <p>PHAIDRA unterstützt die gezielte Suche nach barrierefrei zugänglichen digitalen Objekten über spezielle Barrierefreiheits-Metadaten. Als Grundlage dafür wurden die Schema.org Accessibility Properties for Discoverability Vocabulary herangezogen, ins Deutsche übersetzt und an die Nutzung digitaler Inhalte im Repositorium angepasst. In der Suche stehen folgende Filteroptionen zur Verfügung:</p>
            <ul>
              <li><strong>Barrierefreiheit: Steuerung (Accessibility control)</strong><br />Gibt an, wie ein Objekt bedient oder gesteuert werden kann (z. B. Tastaturbedienung, Maus, Touch).</li>
              <li><strong>Barrierefreiheit: Störung (Accessibility hazard)</strong><br />Beschreibt potenzielle Barrieren oder Risiken, z. B. flackernde Inhalte, starke Kontraste oder akustische Reize.</li>
              <li><strong>Barrierefreiheit: Merkmal (Accessibility feature)</strong><br />Kennzeichnet vorhandene unterstützende Merkmale, z.B. Untertitel, strukturierter Text, Alternativtexte oder Transkripte.</li>
            </ul>
            <p>Wichtig: Die Barrierefreiheitsfilter basieren ausschließlich auf den von den Uploader*innen erfassten Metadaten. Sie stellen keine automatische oder rechtliche Bewertung der tatsächlichen Barrierefreiheit eines Objekts dar, sondern dienen der besseren Auffindbarkeit entsprechend beschriebener Inhalte.</p>
            <p><strong>Lizenz</strong></p>
            <p>Filter nach vergebenen Lizenzen:</p>
            <ul>
              <li>Alle Rechte vorbehalten,</li>
              <li>GPLv3,</li>
              <li>CC BY,</li>
              <li>CC BY-SA,</li>
              <li>CC BY-NC,</li>
              <li>CC BY-ND,</li>
              <li>CC BY-NC-SA,</li>
              <li>CC BY-NC-ND.</li>
            </ul>
            <p><strong>Datum</strong></p>
            <p>Upload-Datum (Tage, Monate, Jahre).</p>
            <p><strong>Autor*innen</strong></p>
            <p>Filter nach Personen/Institutionen, die als Autor*innen des digitalen Objekts eingetragen wurden. Mit den Suchleisten kann sowohl nach Namen von Personen bzw. Institutionen als auch nach Accountnamen gefiltert werden.</p>
            <p><strong>Rollen</strong></p>
            <p>Filter nach allen vergebenen Rollen in Bezug auf das digitale Objekt (z.B. Fotograf*in, Herausgeber*in, Uploader*in). Mit den Suchleisten kann sowohl nach Namen von Personen bzw. Institutionen als auch nach Accountnamen gefiltert werden.</p>

            <h3>4.4. Darstellung der Suchergebnisse</h3>
            <p>Nach dem Absenden einer Suchanfrage zeigt PHAIDRA die Ergebnisse in einer Übersichtsliste an. Die Darstellung ist für alle Benutzer*innen identisch (unabhängig vom Login-Status). Für jedes Ergebnis zeigt PHAIDRA:</p>
            <ul>
              <li>Vorschaubild (falls unterstützt wird und nicht zugangsbeschränkt),</li>
              <li>Titel,</li>
              <li>Upload-Datum,</li>
              <li>Objekttyp (Icon),</li>
              <li>Rolle,</li>
              <li>Kurzbeschreibung,</li>
              <li>PHAIDRA-URL,</li>
              <li>Lizenz / rechtliche Angabe,</li>
              <li>ggf. Hinweis bei Zugangsbeschränkung.</li>
            </ul>
            <p>Durch Anklicken eines Suchergebnisses öffnet sich die Detailansicht des digitalen Objekts (siehe Kapitel 4 Suchen, Finden und Objektansicht → 4.5.).</p>

            <h3>4.5. Detailansicht eines digitalen Objekts</h3>

            <h4>4.5.1. Einzelnes Objekt</h4>
            <p>Die Detailansicht eines einzelnen digitalen Objekts besteht aus drei Bereichen:</p>
            <ul>
              <li>Vorschau-/Viewer-Bereich (links/oben),</li>
              <li>Informations- und Funktionsbereich (rechts),</li>
              <li>Metadatenbereich (links/unten).</li>
            </ul>
            <p>Die genaue Darstellung hängt vom Objekttyp und den Zugangsrechten ab. Die Detailansicht öffnet sich, sobald die Vorschauansicht eines Suchergebnisses angeklickt wird.</p>
            <p><strong>Vorschau-/Viewer-Bereich (links/oben)</strong></p>
            <p>Der zentrale Bereich zeigt die Datei – wenn das Dateiformat von PHAIDRA unterstützt wird und das Objekt öffentlich zugänglich ist. Die Anzeige kann auch in einem eigenen Fenster im Vollbildmodus geöffnet werden. Sie umfasst typische Viewer-Funktionen (Zoomen, Blättern, Inhaltsverzeichnis, Abspielen, Pausieren, Lautstärke, Fortschrittsanzeige etc.). Bei Dateien in nicht-unterstützten Formaten erscheint lediglich ein Icon. (Weitere Informationen zu unterstützten Dateiformaten finden Sie in Kapitel 6 Objekte erstellen → 6.1.2. und 6.2.1.1.).</p>
            <p><strong>Informations- und Funktionsbereich (rechts)</strong></p>
            <p>Auf der rechten Seite werden technische und administrative Informationen sowie Funktionen in mehreren Kästen untereinander dargestellt. Dieser Bereich ist immer sichtbar – unabhängig davon, ob die Datei selbst zugänglich ist oder nicht.</p>
            <p><strong>Zitierfähige Links</strong><br />Enthält PHAIDRA-URL, Handle, DOI (falls vorhanden). Wenn ein DOI vergeben wurde, erscheint zusätzlich der Button Zitieren. Damit kann die Zitation in verschiedenen Stilen generiert werden (z. B. APA, MLA, Chicago). Weitere Informationen zu DOIs finden Sie in Kapitel 5 Persistente Identifikatoren in PHAIDRA → 5.2.</p>
            <p><strong>Inhalt</strong><br />Download-Button (Herunterladen). Bei Bildern ist der Download in verschiedenen Größen möglich.</p>
            <p><strong>Rechte</strong><br />Vom Uploader des Objekts ausgewählte Lizenz.</p>
            <p><strong>Details</strong><br />Enthält technische und administrative Angaben:</p>
            <ul>
              <li><strong>Uploader</strong><br />Klickbare Anzeige des Accountnamens → öffnet ein Email-Fenster.</li>
              <li><strong>Ressourcentyp</strong><br />Technisch; z.B. Text (PDF), Bild, Video.</li>
              <li><strong>Format</strong><br />Dateiendung oder MIME-Type; z.B. application/pdf, image/tiff, video/mp4.</li>
              <li><strong>Erstellt</strong><br />Datum und Uhrzeit des Uploads.</li>
            </ul>
            <p><strong>Nutzungsstatistik</strong><br />Anzeige von Views (Aufrufe der Detailseite) und Downloads. Die Zahlen sind jedoch nur ungefähre Richtwerte. Automatische Zugriffe (z. B. durch Bots) können enthalten sein.</p>
            <p><strong>Objekt ist Mitglied von (falls vorhanden)</strong><br />Anzeige etwaiger zugehöriger Collections. Der Name der Collection ist anklickbar → führt direkt zur Detailansicht der Collection.</p>
            <p><strong>Versionen (falls vorhanden)</strong><br />Anzeige früherer oder späterer Versionen des Objekts. Die Titel der Versionen sind anklickbar → führt direkt zur Detailansicht der Version.</p>
            <p><strong>Metadaten</strong><br />Enthält Links zu den Metadaten in den Formaten JSON-LD / XML und IIIF-MANIFEST (bei Bildern).</p>
            <p><strong>Exportformate</strong><br />PHAIDRA unterstützt mehrere exportierbare Metadatenformate, darunter Dublin Core, DataCite, LOM (Learning Object Metadata), EDM (European Data Model), und OpenAIRE. Die Links führen zur vollständigen Darstellung der Metadaten in den jeweiligen Formaten (für nähere Informationen, siehe Kapitel 6 Objekte erstellen → 6.2.1.).</p>
            <p><strong>Metadatenbereich (links/unten)</strong></p>
            <p>Unterhalb des Viewer-Bereichs befindet sich der Metadatenbereich, in dem alle im Metadateneditor eingetragenen Informationen angezeigt werden. Dieser Bereich ist immer sichtbar – unabhängig davon, ob die Datei selbst zugänglich ist oder nicht. Die Metadaten werden strukturiert und leserfreundlich angezeigt, in der gleichen Logik, wie sie von den Uploader*innen im Metadateneditor eingegeben wurden. Typischerweise umfasst dieser Bereich:</p>
            <ul>
              <li>Objekttyp (inhaltliche Einordnung, nicht zu verwechseln mit dem technischen Format; z.B. Fotografie, Interview, Dataset, Lernobjekt);</li>
              <li>Titel;</li>
              <li>Untertitel (falls vorhanden);</li>
              <li>Beschreibung;</li>
              <li>Stichworte (als Tags angezeigt);</li>
              <li>Rollen (Personen und/oder Institutionen; z.B. Autor*in, Fotograf*in, Datenlieferant*in);</li>
              <li>Schlagwort (ÖFOS 2012) (Wissenschaftsklassifikation);</li>
              <li>Organisationseinheit (institutionelle Zuordnung; eigene Institution oder externe Einrichtungen);</li>
              <li>Lizenz.</li>
            </ul>
            <p>Falls die Uploader*innen zusätzliche Metadatenfelder verwendet haben, erscheinen diese ebenfalls in diesem Bereich (z.B. zeitliche Abdeckung, Projekt, bibliographische Metadaten, Barrierefreiheit).</p>

            <h4>4.5.2. Collection</h4>
            <p>Die Detailansicht einer Collection ähnelt grundsätzlich der eines Einzelobjekts, weist jedoch einige wichtige Unterschiede auf.</p>
            <p><strong>Vorschau-/Viewer-Bereich (nicht verfügbar)</strong></p>
            <p>Da Collections keine Dateien enthalten, gibt es keinen Vorschau- oder Viewer-Bereich.</p>
            <p><strong>Informations- und Funktionsbereich (rechts)</strong></p>
            <p>Der rechte Bereich entspricht weitgehend demjenigen eines Einzelobjekts (z. B. zitierfähige Links, technische Angaben, Exportformate), enthält jedoch zusätzlich den Kasten Inhalt. Dieser zeigt die Anzahl der Mitglieder der Collection (digitale Objekte oder Sub-Collections). Über den Button Mitglieder anzeigen kann eine Liste aller Mitglieder aufgerufen werden.</p>
            <p><strong>Metadatenbereich (links/unten)</strong></p>
            <p>Der Metadatenbereich zeigt alle für Collections relevanten Pflichtfelder sowie alle optional ausgefüllten Felder.</p>
            <p><strong>Mitgliederbereich (unterhalb des Metadatenbereichs)</strong></p>
            <p>Hier werden alle Mitglieder-Objekte angezeigt, die der Collection zugeordnet sind (inklusive Titel, ggf. Vorschaubild, Objekttyp-Icon, Kurzbeschreibung, Objekt-ID, ggf. Hinweis auf Zugangsbeschränkung).</p>
            <p>Die Mitglieder erscheinen in der umgekehrten Reihenfolge, in der sie der Collection zugeordnet wurden. Diese Anzeige-Reihenfolge kann nachträglich verändert werden (siehe Kapitel 9 Collections → 9.2.3.).</p>
            <p>Jedes Mitglied der Liste kann direkt angeklickt werden, um zur jeweiligen Detailansicht zu gelangen.</p>

            <!-- 5 -->

        </section>

        <section v-show="isChapter('s5')">
        <h2 id="s5">5. Persistente Identifikatoren in PHAIDRA</h2>
            <p>Persistente Identifikatoren (Persistent Identifiers, kurz: PIDs) sind dauerhafte, stabile Kennungen für digitale Objekte. Sie stellen sicher, dass ein Objekt auch dann eindeutig referenzierbar bleibt, wenn sich technische Details wie Server, Speicherorte oder URL-Strukturen ändern. In PHAIDRA spielen persistente Identifikatoren eine zentrale Rolle für die nachhaltige Auffindbarkeit und Zitierfähigkeit von digitalen Objekten, und tragen damit wesentlich zur Nachnutzbarkeit in Forschung, Lehre und Studium bei.</p>

            <h3>5.1. Automatische PID-Vergabe</h3>
            <p>Jedes in PHAIDRA veröffentlichte Objekt erhält persistente Identifikatoren:</p>
            <ul>
              <li>einen PHAIDRA-Link (eine benutzerfreundliche URL zur direkten Anzeige des Objekts) und</li>
              <li>einen Handle (einen dauerhaften, systemunabhängigen Identifikator),</li>
              <li>und optional einen DOI (Digital Object Identifier; siehe Kapitel 5 → 5.2.).</li>
            </ul>
            <p>PHAIDRA-Link und Handle werden im Zuge des Hochladevorgangs automatisch vergeben. Die Identifikatoren erscheinen in der Detailansicht des Objekts im Kasten Zitierfähige Links, im Informations- und Funktionsbereich (rechts).</p>

            <h3>5.2. DOI-Vergabe</h3>
            <p>DOIs werden in PHAIDRA nicht automatisch vergeben. Ob und wie ein DOI beantragt werden kann, entscheidet das Repositorium. Wird dies angeboten, kann ein DOI separat beantragt werden, entweder vor dem Hochladen (wenn der DOI in das Objekt selbst integriert werden soll) oder nach dem Hochladen (für bereits in PHAIDRA archivierte Objekte).</p>
            <p><strong>DOI-Vergabe vor dem Hochladen</strong></p>
            <p>Um einen DOI für ein digitales Objekt zu beantragen, bevor dieses in PHAIDRA hochgeladen wird, gehen Sie bitte wie folgt vor:</p>
            <ol>
              <li>Sie beantragen den DOI über den DOI-Service Ihres Repositoriums.</li>
              <li>Sie fügen den DOI in das digitale Objekt (z.B. ein PDF-Dokument) ein.</li>
              <li>Sie laden das digitale Objekt in PHAIDRA hoch (siehe Kapitel 6 Objekte erstellen → 6.2.) und tragen den DOI in das entsprechende Metadatenfeld ein (siehe Kapitel 8 → 8.1.).</li>
            </ol>
            <p><strong>DOI-Vergabe nach dem Hochladen</strong></p>
            <p>Um einen DOI für ein digitales Objekt zu beantragen, das bereits in PHAIDRA gespeichert ist, können Sie entweder den DOI-Service Ihres Repositoriums nutzen oder die Funktion DOI anfordern im PHAIDRA User Interface verwenden.</p>
            <p><strong>Option 1: Nachträgliche DOI-Vergabe über den DOI-Service</strong></p>
            <ol>
              <li>Sie beantragen den DOI über den DOI-Service Ihres Repositoriums.</li>
              <li>Sie tragen den DOI in das entsprechende Metadatenfeld Ihres digitalen Objekts in PHAIDRA ein (siehe Kapitel 8 → 8.1.) → Der DOI wird im Kasten Zitierfähige Links in der Detailansicht des Objekts angezeigt und kann für Zitationen verwendet werden.</li>
            </ol>
            <p><strong>Option 2: Nachträgliche DOI-Vergabe via PHAIDRA User Interface</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Klick auf DOI anfordern im Kasten Zitierfähige Links des Informations- und Funktionsbereichs (rechts) → Ein Fenster öffnet sich.</li>
              <li>Antrag durch Klick auf DOI anfordern bestätigen.</li>
              <li>Sobald der DOI registriert wurde, tragen Sie den DOI in das entsprechende Metadatenfeld Ihres digitalen Objekts in PHAIDRA ein (siehe Kapitel 8 → 8.1.) → Der DOI wird im Kasten Zitierfähige Links in der Detailansicht des Objekts angezeigt und kann für Zitationen verwendet werden.</li>
            </ol>

            <!-- 6 -->

        </section>

        <section v-show="isChapter('s6')">
        <h2 id="s6">6. Objekte erstellen</h2>

            <h3>6.1. Überblick: Wie funktioniert das Hochladen in PHAIDRA?</h3>
            <p>Das Erstellen eines neuen Objekts in PHAIDRA besteht i.d.R. aus denselben grundlegenden Schritten:</p>
            <ol>
              <li>Anmelden</li>
              <li>Reiter Hochladen</li>
              <li>Neues Objekt erstellen</li>
              <li>Objekttyp auswählen</li>
              <li>Datei hinzufügen</li>
              <li>Metadaten eintragen</li>
              <li>Lizenz vergeben</li>
              <li>ggf. Zugriff beschränken</li>
              <li>Vorschau prüfen</li>
              <li>Hochladen</li>
            </ol>
            <p>Die Schritte Datei hinzufügen und Lizenz vergeben entfallen bei der Erstellung von Collections. Beides geschieht auf Ebene der Mitglieder-Objekte, nicht auf Collection-Ebene (siehe Kapitel 9 Collections).</p>
            <p>Während des Uploads speichert PHAIDRA keine Entwürfe. Ein Objekt existiert im Repositorium erst, wenn der Upload vollständig abgeschlossen ist.</p>
            <p>Hochgeladene Objekte werden vor der Veröffentlichung nicht vom Support überprüft. Sobald ein*e Uploader*in ein Objekt hochgeladen hat, wird dieses gemäß den gewählten Zugriffseinstellungen sofort veröffentlicht. Die/der Uploader*in ist dafür verantwortlich, dass dessen Inhalte den gesetzlichen, ethischen und institutionellen Anforderungen entsprechen. Weitere Informationen finden Sie in den Nutzungsbedingungen und der Policy Ihres Repositoriums.</p>

            <h4>6.1.1. Welche Upload-Optionen gibt es?</h4>
            <p>Beim Klick auf den Reiter Hochladen in der Navigationsleiste stehen folgende Optionen zur Verfügung:</p>
            <ul>
              <li><strong>Neues Objekt erstellen</strong><br />Für Einzelobjekte, Archivordner oder Collections.</li>
              <li><strong>Open Educational Resources (OER) hochladen</strong><br />Spezielles Metadatenformular für offen lizenzierte Lehr- und Lernmaterialien (siehe Kapitel 7 Open Educational Resources (OER) in PHAIDRA).</li>
              <li><strong>Vorlage öffnen</strong><br />Nützlich, wenn wiederkehrende Metadaten verwendet werden sollen (siehe Kapitel 6 Objekte erstellen → 6.3.).</li>
            </ul>

            <h4>6.1.2. Technische Rahmenbedingungen</h4>
            <p>Beim Upload von Dateien gelten folgende technische Rahmenbedingungen:</p>
            <p><strong>Dateigröße:</strong> Für sehr große Dateien empfehlen wir, vor dem Hochladen Kontakt mit dem Support Ihres Repositoriums aufzunehmen.</p>
            <p><strong>Unterstützte Dateiformate:</strong> Alle Dateiformate werden akzeptiert. Eine Vorschau ist nur für bestimmte Medienarten in bestimmten Dateiformaten verfügbar (siehe Kapitel 6 Objekte erstellen → 6.2.1.1.).</p>

            <h4>6.1.3. Was passiert nach dem Hochladen?</h4>
            <p>Im Zuge des erfolgreichen Uploads erhält das digitale Objekt automatisch eine PHAIDRA-URL (Objekt-iD) und einen Handle, sowie eine Detailansicht mit Vorschau (falls unterstützt), Metadaten, Download-Möglichkeiten (abhängig von den eingestellten Zugriffsrechten), und Nutzungsstatistiken.</p>
            <p>Es sei nochmals betont, dass hochgeladene Objekte vor der Veröffentlichung nicht vom Support überprüft werden. Sobald ein*e Uploader*in ein Objekt hochgeladen hat, wird dieses gemäß den gewählten Zugriffseinstellungen sofort veröffentlicht. Die/der Uploader*in ist dafür verantwortlich, dass die hochgeladenen Inhalte den gesetzlichen, ethischen und institutionellen Anforderungen entsprechen. Weitere Informationen finden Sie in den Nutzungsbedingungen und der Policy Ihres Repositoriums.</p>

            <h3>6.2. Neues Objekt erstellen</h3>
            <p>Das Erstellen eines digitalen Objekts (Einzelobjekt, Archivordner oder Collection) erfolgt über das User Interface. Benutzer*innen melden sich dafür bei PHAIDRA an (siehe Kapitel 2 Login und Startseite → 2.1.).</p>
            <p><strong>Workflow – Erste Schritte</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Klick auf den Reiter Hochladen in der Navigationsleiste.</li>
              <li>Klick auf Neues Objekt erstellen.</li>
              <li>→ Der Metadateneditor öffnet sich.</li>
            </ol>

            <h4>6.2.1. Metadaten</h4>
            <p>Im Reiter Metadaten des Metadateneditors stellt PHAIDRA für jedes Objekt Metadatenfelder bereit:</p>
            <ul>
              <li><strong>Pflichtfelder</strong><br />Alle Felder, die mit einem * markiert sind, müssen ausgefüllt werden. Ohne diese Felder kann das Objekt nicht gespeichert werden.</li>
              <li><strong>Optionale Felder</strong><br />Alle anderen Metadatenfelder sind optional und können ergänzt werden, wenn zusätzliche Informationen sinnvoll sind. Über den Button + Metadatenfeld hinzufügen kann aus einer Liste von rund 100 verfügbaren Feldern ausgewählt werden.</li>
            </ul>
            <p>Neben jedem Metadatenfeld ist angegeben, in welcher Sprache die Informationen eingetragen werden (z.B. deu oder eng). Mit Klick auf die drei vertikalen Punkte rechts daneben kann das entsprechende Feld dupliziert und somit beliebig oft verwendet werden. Dadurch können z.B. Titel, Beschreibung oder Stichworte in mehreren Sprachen eingetragen werden. Dies ist für alle Felder, mit Ausnahme des Lizenz-Feldes, möglich.</p>
            <p>Die in PHAIDRA erfassten Metadaten dienen nicht nur der Anzeige innerhalb des Repositoriums, sondern können auch in standardisierten Metadatenformaten exportiert werden. Dadurch wird die Nachnutzung, Weitergabe und Sichtbarkeit der Objekte in externen Systemen und Suchdiensten unterstützt.</p>
            <p>PHAIDRA stellt Metadaten in folgenden Formaten zur Verfügung:</p>
            <ul>
              <li><strong>Dublin Core</strong><br />Ein weit verbreiteter, allgemeiner Metadatenstandard.</li>
              <li><strong>DataCite</strong><br />Speziell für Forschungsdaten und zitierfähige Objekte.</li>
              <li><strong>LOM (Learning Object Metadata)</strong><br />Für Lehr- und Lernmaterialien.</li>
              <li><strong>EDM (Europeana Data Model)</strong><br />Für kulturelle und sammlungsbezogene Objekte.</li>
              <li><strong>OpenAIRE</strong><br />Für die Einbindung in Forschungsinformationssysteme und Open-Science-Infrastrukturen.</li>
            </ul>
            <p>Die exportierten Metadaten basieren auf den im Metadateneditor eingegebenen Informationen. Die Exportformate können in der Detailansicht eines Objekts im Informations- und Funktionsbereich (rechts) aufgerufen werden (siehe Kapitel 4 Suchen, Finden und Objektansicht → 4.5.).</p>

            <h5>6.2.1.1. Pflichtfelder</h5>
            <p><strong>Objekttyp* (im technischen Sinn)</strong></p>
            <p>Als erstes verpflichtendes Metadatenfeld muss der Objekttyp (im technischen Sinn) festgelegt werden. Dieser bestimmt, ob und wie das Objekt im Viewer von PHAIDRA dargestellt wird, hat jedoch keinen Einfluss auf die eigentliche Speicherung der Datei. Folgende Objekttypen stehen zur Auswahl:</p>
            <ul>
              <li><strong>Bild</strong><br />Für TIFF-, JPG/JPEG, JPEG 2000-, PNG-, GIF-, BMP-Dateien.</li>
              <li><strong>Audio</strong><br />Für WAV-, FLAC-, MP3-, OGG-Dateien.</li>
              <li><strong>Video</strong><br />Für AVI-, MPEG-, MKV-, MP4-, QuickTime (MOV) Dateien.</li>
              <li><strong>Text (PDF)</strong><br />Für PDF-Dateien.</li>
              <li><strong>Sonstige Dokumente / Daten</strong><br />Für Archivordner (z.B. ZIP, TAR) und alle anderen Dateiformate.</li>
              <li><strong>Collection</strong><br />Zur Erstellung eines strukturellen Objekts, das keine Datei enthält, sondern mehrere andere PHAIDRA-Objekte zusammenfasst.</li>
            </ul>
            <p>Die hier genannten Dateiformate sind für PHAIDRA empfohlene Formate. Sie eignen sich einerseits besonders gut für die Langzeitarchivierung und ermöglichen andererseits eine direkte Vorschau und Nutzung im Repositorium. Wenn Dateien in anderen als den genannten Formaten hochgeladen werden, werden diese von PHAIDRA ebenfalls sicher gespeichert, aber nicht direkt im Viewer dargestellt.</p>
            <p><strong>Datei zum Hochladen*</strong></p>
            <p>Hier wird die Datei (eine einzelne Datei oder ein Archivordner) hinzugefügt (entfällt beim Objekttyp Collection).</p>
            <p><strong>Objekttyp* (im inhaltlichen Sinn)</strong></p>
            <p>PHAIDRA erlaubt eine Einfach- oder Mehrfachauswahl für die inhaltliche Klassifizierung des Objekttyps (entfällt beim Objekttyp Collection).</p>
            <p>Objekttyp Bild:<br />Verfügbare Kategorien: botanisches Exemplar, Diapositiv, Fotografie, Karte, Kunstwerk, Lernobjekt, physische Probe, Wandtafel, sonstige.</p>
            <p>Objekttyp Audio:<br />Verfügbare Kategorien: Interview, Kunstwerk, Lernobjekt, musikalische Komposition, Vortrag, sonstige.</p>
            <p>Objekttyp Video:<br />Verfügbare Kategorien: Interview, Kunstwerk, Lernobjekt, Vortrag, sonstige.</p>
            <p>Objekttyp Text (PDF):<br />Verfügbare Kategorien: Arbeitspapier, Bericht, Bibliografie, Brief, Buch, Buchkapitel, Datenmanagementplan, Forschungsbericht, Hochschulschrift, Konferenzpräsentation, Konferenzveröffentlichung, Kunstwerk, Lernobjekt, Magazin (Zeitschrift), Musiknotation, Preprint, Projektergebnis, Rezension, technischer Bericht, Vortrag, wissenschaftlicher Artikel, Zeitschriftenartikel, Zeitung, sonstige.</p>
            <p>Objekttyp Sonstige Dokumente / Daten:<br />Verfügbare Kategorien: alle Optionen der anderen Objekttypen und 3D Model, Archivssammlung, Dataset, Herbarium, Musiknotation, Website.</p>
            <p><strong>Titel*</strong></p>
            <p>Freitextfeld für die Bezeichnung des Objekts.</p>
            <p><strong>Untertitel</strong></p>
            <p>Optionales Feld für die nähere Bezeichnung des Objekts.</p>
            <p><strong>Sprache des Objektes (nur bei Objekttyp Text (PDF))</strong></p>
            <p>Feld zur Angabe der Sprache eines Textdokuments.</p>
            <p><strong>Beschreibung*</strong></p>
            <p>Freitextfeld zur inhaltlichen Beschreibung des Objekts. Je nach Material können hier verschiedene Informationen eingetragen werden (z.B. Abstract, Zusammenfassung, Kontext, Methodologie, Analyse, technische Details, Hinweise zur Nachnutzung, Zielgruppe etc.).</p>
            <p><strong>Stichworte*</strong></p>
            <p>Freitextfeld für beliebig viele Stichworte, die als Tags dargestellt werden. Jeder Ausdruck wird mit Enter bestätigt, auch Mehrwortausdrücke sind möglich.</p>
            <p><strong>Rolle*</strong></p>
            <p>Feld zur Angabe von Personen und/oder Institutionen, die in Beziehung zum Objekt oder zur Collection stehen.</p>
            <p>Personenrollen:</p>
            <p>Beim Hinzufügen einer Person sind Vor- und Nachname verpflichtend einzutragen. Optional kann die ORCID-iD der Person ergänzt werden. Dadurch wird ein Link von den Metadaten des Objekts in PHAIDRA zum ORCID-Record der Person erzeugt, es findet jedoch kein Datenaustausch zwischen ORCID und PHAIDRA statt.</p>
            <p>Über die drei Punkte neben dem Eingabefeld kann dieses erweitert (bzw. dupliziert) werden und zusätzliche Angaben können ergänzt werden – Lebensdaten, Identifikatoren (ORCID, GND, VIAF, Wikidata iD, LCNAF, ISNI, URI), institutionelle Zugehörigkeit.</p>
            <p>Institutionenrollen:</p>
            <p>Hier kann die eigene Institution oder eine andere Institution ausgewählt werden. Im Fall der eigenen Institution kann eine spezifische Organisationseinheit angegeben werden, entweder über die Drop-Down-Liste oder die hierarchische Ansicht. Andere Institutionen können mittels Research Organization Registry (ROR) gesucht und ausgewählt werden. Wenn die entsprechende Institution keine ROR-iD hat, ist die Option Andere auszuwählen und der Name der Institution manuell einzutragen.</p>
            <p><strong>Schlagwort (ÖFOS)*</strong></p>
            <p>Klassifikationsfeld nach ÖFOS 2012 (Österreichische Systematik der Wissenschaftszweige). Jedes Objekt muss mindestens eine ÖFOS-Kategorie erhalten. Es gibt zwei Auswahlmodi:</p>
            <ul>
              <li><strong>Drop-down-Suche</strong><br />Einfach nach Begriffen suchen, z.B. Archäologie, Umwelttechnik, Musikwissenschaft.</li>
              <li><strong>Hierarchische Darstellung</strong><br />Baumstruktur der Wissenschaftszweige, z. B. 5. SOZIALWISSENSCHAFTEN → 508. Medien- und Kommunikationswissenschaften → 508003. Bibliothekswissenschaft.</li>
            </ul>
            <p><strong>Organisationseinheit*</strong></p>
            <p>Feld für die institutionelle Zugehörigkeit des Objekts. Es gibt zwei Hauptoptionen:</p>
            <ul>
              <li><strong>Organisationseinheit der eigenen Institution</strong><br />Auswahl über Drop-down oder hierarchische Struktur.</li>
              <li><strong>Externe Einrichtung</strong></li>
            </ul>
            <p>Hinweis: Mehrere Angaben sind möglich. Ein Objekt kann sowohl einer Organisationseinheit der eigenen Institution als auch einer externen Einrichtung zugeordnet werden, wenn dies inhaltlich zutrifft.</p>
            <p><strong>Lizenz*</strong></p>
            <p>Feld für die rechtliche Angabe, die klarstellt, wie die Inhalte genutzt werden dürfen (entfällt beim Objekttyp Collection).</p>
            <p>Zur Auswahl stehen:</p>
            <ul>
              <li><strong>Public Domain Mark</strong><br />Es gibt keine urheberrechtlichen Beschränkungen. Das bedeutet, dass andere Ihre Daten wiederverwenden oder verbreiten dürfen.</li>
              <li><strong>Creative-Commons-Lizenzen</strong><br />Sie erlauben die Wiederverwendung unter bestimmten Bedingungen, je nach gewählter Lizenz (z. B. erlaubt CC BY die Wiederverwendung und Verbreitung Ihrer Daten, verlangt jedoch eine Namensnennung).</li>
              <li><strong>MIT-Lizenz</strong><br />Sie erlaubt die Wiederverwendung, Änderung und Verbreitung von Software, solange die Lizenz und der Urheberrechtsvermerk beibehalten werden.</li>
              <li><strong>Alle Rechte vorbehalten</strong><br />Die/der Urheberrechtsinhaber*in behält alle Rechte und ohne ihre/seine ausdrückliche Genehmigung dürfen die Daten nicht wiederverwendet oder verbreitet werden.</li>
            </ul>
            <p>Wichtig: Die Lizenz kann nach dem Upload nicht mehr geändert werden, mit einer einzigen Ausnahme: Eine Lizenz kann von Alle Rechte vorbehalten zu einer offenen Lizenz (z. B. CC BY) geändert werden. Umgekehrt ist eine Änderung von CC BY → Alle Rechte vorbehalten NICHT möglich. Das bedeutet: Vor dem Upload müssen alle rechtlichen Fragen geklärt sein. Uploader*innen müssen sicherstellen, dass sie die Rechte zur Veröffentlichung besitzen.</p>

            <h5>6.2.1.2. Weitere Felder</h5>
            <p>Neben den Pflichtfeldern bietet der Metadateneditor zahlreiche optionale Metadatenfelder, die bei Bedarf hinzugefügt werden können. Damit lassen sich Objekte wesentlich genauer beschreiben.</p>
            <p>Es gibt zwei Möglichkeiten, zusätzliche Metadaten zu verwenden:</p>
            <ul>
              <li>freie Auswahl aus allen verfügbaren Feldern über den Button + Metadatenfeld hinzufügen,</li>
              <li>vordefinierte thematische Bereiche, die gruppierte Felder anbieten: Terminologiedienste, Geltungsbereich, Projekt, Repräsentiertes Objekt, Bibliographische Metadaten, Barrierefreiheit.</li>
            </ul>
            <p>Im Folgenden werden alle Bereiche im Detail erklärt.</p>
            <p><strong>+ Metadatenfeld hinzufügen</strong></p>
            <p>Über diesen Button öffnet sich die vollständige Liste aller rund 70 Metadatenfelder, die PHAIDRA unterstützt. Uploader*innen können jedes beliebige Feld auswählen und durch Klick auf Hinzufügen in den Metadateneditor laden. Jedes Feld ist mit einer kurzen Beschreibung der vorgesehenen Verwendungsweise versehen.</p>
            <p><strong>Terminologiedienste</strong></p>
            <p>Dieser Bereich dient dazu, kontrollierte Vokabulare zu nutzen. Enthaltene Felder:</p>
            <ul>
              <li><strong>Schlagwort GND</strong><br />Begriff aus der Gemeinsamen Normdatei.</li>
              <li><strong>Basisklassifikation</strong><br />Bibliothekarische Wissenschaftsklassifikation.</li>
            </ul>
            <p><strong>Geltungsbereich</strong></p>
            <p>Dieser Bereich beschreibt die zeitliche und räumliche Abdeckung des Inhalts. Enthaltene Felder:</p>
            <ul>
              <li><strong>Zeitliche Abdeckung</strong><br />Freitextfeld, Angaben in verschiedener Form möglich (z.B. 1900–1920 oder 12. Jahrhundert).</li>
              <li><strong>Abgebildeter/dargestellter Ort (Geonames)</strong><br />Exakte Ortsangabe über den Geonames-Dienst.</li>
            </ul>
            <p><strong>Projekt</strong></p>
            <p>Dieser Bereich dient zur Verknüpfung eines Objekts mit einem Forschungsprojekt. Enthaltene Felder:</p>
            <ul>
              <li>Titel,</li>
              <li>Beschreibung,</li>
              <li>von – bis (Projektlaufzeit),</li>
              <li>Akronym,</li>
              <li>Code / Identifikator (z. B. FWF-Nummer, EU-Projektnummer),</li>
              <li>Homepage,</li>
              <li>Typ des Identifikators + Identifikator,</li>
              <li>Fördergeber + Typ des Fördergeber-Identifikators + Fördergeber-Identifikator.</li>
            </ul>
            <p><strong>Repräsentiertes Objekt</strong></p>
            <p>Dieser Bereich ist besonders relevant für Digitalisate, archivische Quellen und Sammlungsobjekte. Enthaltene Felder:</p>
            <ul>
              <li>Typ des Datums (z. B. Erstellungsdatum, Änderungsdatum) + Datum,</li>
              <li>Inschrift,</li>
              <li>Signatur,</li>
              <li>Eingangsnummer,</li>
              <li>Provenienz,</li>
              <li>Produktionsbetrieb,</li>
              <li>Herstellungsort,</li>
              <li>Aufbewahrungsort,</li>
              <li>Zustand,</li>
              <li>Höhe (+ Maßeinheit),</li>
              <li>Breite (+ Maßeinheit),</li>
              <li>Tiefe (+ Maßeinheit),</li>
              <li>Durchmesser (+ Maßeinheit),</li>
              <li>Material,</li>
              <li>Technik.</li>
            </ul>
            <p><strong>Bibliographische Metadaten</strong></p>
            <p>Dieser Bereich ist wichtig für Textobjekte, Artikel, Scans und alles, was eine bibliographische Struktur hat. Hier können auch bereits vergebene persistente Identifikatoren (z.B. DOIs) in die Metadaten des digitalen Objekts eingetragen werden. Enthaltene Felder:</p>
            <ul>
              <li>Typ des Identifikators (z.B. DOI, Handle, ISBN) + Identifikator,</li>
              <li>Typ des Datums (z.B. Eingangsdatum, Erscheinungsdatum) + Datum,</li>
              <li>Band,</li>
              <li>Ausgabe,</li>
              <li>Von Seite,</li>
              <li>Bis Seite.</li>
            </ul>
            <p>Bereich Veröffentlichung:</p>
            <ul>
              <li>Eigene Institution / ROR-ID / Verlag,</li>
              <li>Verlag,</li>
              <li>Ort,</li>
              <li>Datum.</li>
            </ul>
            <p>Bereich Erschienen in:</p>
            <ul>
              <li>Titel,</li>
              <li>Band,</li>
              <li>Ausgabe,</li>
              <li>Erscheinungsdatum,</li>
              <li>ISSN,</li>
              <li>Typ des Identifikators + Identifikator.</li>
            </ul>
            <p>Bereich Ist enthalten in:</p>
            <ul>
              <li>Titel + Untertitel,</li>
              <li>Herausgeber + Vorname + Nachname,</li>
              <li>Seitenanfang + Seitenende,</li>
              <li>ISBN</li>
              <li>Typ des Identifikators + Identifikator.</li>
            </ul>
            <p>Bereich Reihe:</p>
            <ul>
              <li>Titel,</li>
              <li>Band,</li>
              <li>Ausgabe,</li>
              <li>Erscheinungsdatum,</li>
              <li>ISSN,</li>
              <li>Typ des Identifikators + Identifikator.</li>
            </ul>
            <p>Bereich Herausgeber*in:</p>
            <ul>
              <li>Eigene Institution / Verlag,</li>
              <li>Verlag,</li>
              <li>Ort,</li>
              <li>Datum.</li>
            </ul>
            <p>Hinweis: Um einen existierenden DOI für Ihr digitales Objekt einzutragen, können Sie diesen im Feld Identifikator eintragen. Bei Typ des Identifikators ist DOI bereits voreingestellt. Der DOI wird nach dem Hochladen automatisch in der Detailansicht des Objekts im Bereich Zitierfähige Links angezeigt. Informationen zur DOI-Vergabe finden Sie in Kapitel 5 Persistente Identifikatoren in PHAIDRA.</p>
            <p><strong>Barrierefreiheit</strong></p>
            <p>Mit diesen optionalen Metadatenfeldern kann beschrieben werden, wie zugänglich ein digitales Objekt ist. Die Felder basieren auf den Schema.org Accessibility Properties for Discoverability Vocabulary, wurden ins Deutsche übersetzt und für die Nutzung in PHAIDRA angepasst. Enthaltene Felder:</p>
            <ul>
              <li><strong>Steuerung (Accessibility control)</strong><br />Beschreibt, wie das Objekt bedient werden kann (z. B. Tastatur, Maus, Touch).</li>
              <li><strong>Betriebsart (Access mode)</strong><br />Beschreibt die primäre Wahrnehmungsform des Inhalts (z. B. visuell, auditiv).</li>
              <li><strong>Störung (Accessibility hazard)</strong><br />Weist auf mögliche Barrieren oder Risiken hin (z. B. flackernde Inhalte, starke akustische Reize).</li>
              <li><strong>Merkmal (Accessibility feature)</strong><br />Kennzeichnet vorhandene unterstützende Eigenschaften (z. B. Untertitel, strukturierter Text, Transkript).</li>
            </ul>
            <p>Die Angabe dieser Felder ist freiwillig, wird jedoch insbesondere für Lehrmaterialien und OER empfohlen, da sie die Auffindbarkeit barrierefreier Inhalte über die Suchfilter in PHAIDRA ermöglicht.</p>

            <h4>6.2.2. Zugangsberechtigungen</h4>
            <p>Der Reiter Zugangsberechtigungen des Editors wird verwendet, wenn der Zugriff auf ein Objekt eingeschränkt werden soll. Zugangsberechtigungen wirken nur auf Dateien, nicht auf Metadaten.</p>
            <p>Wird hier nichts geändert, bleibt die Standardeinstellung bestehen: Derzeit ist das Objekt weltweit uneingeschränkt aufrufbar. Das bedeutet, die Dateien (Preview und Download) sind weltweit öffentlich zugänglich. Die Metadaten bleiben immer öffentlich sichtbar, unabhängig von Beschränkungen.</p>
            <p>Wird eine Zugangsbeschränkung gesetzt, erscheint sie im oberen Bereich unter: Folgende Zugriffsbeschränkungen sind bereits definiert.</p>
            <p>Fehlerhafte oder nicht mehr benötigte Einträge können hier jederzeit mit Klick auf Rechte entfernen entfernt werden.</p>
            <p>Falls eine Beschränkung nur zeitlich gelten soll, kann ein Ablaufdatum gesetzt werden: Ablaufdatum bearbeiten. Nach Erreichen des Datums wird der Zugriff automatisch wieder freigegeben.</p>
            <p>PHAIDRA bietet folgende Optionen zur Zugriffsverwaltung:</p>
            <ul>
              <li><strong>Zugriff nur für Eigentümer*in (restrict access to me)</strong><br />Nur die Person, die das Objekt hochlädt, kann die Datei ansehen und herunterladen.</li>
              <li><strong>Zugriff für bestimmte Personen (Personensuche)</strong><br />Über die Suchleiste können konkrete Personen ausgewählt und bestätigt werden, die zugriffsberechtigt sein sollen.</li>
              <li><strong>Zugriff über Benutzernamen (Benutzernamensuche)</strong><br />Hier können Benutzernamen (individuelle Accounts oder Service-Accounts) direkt eingetragen werden. Dies hat bei personengebundenen Accounts die gleichen Auswirkungen wie die Personensuche, ist aber ein anderer Einstiegspunkt.</li>
              <li>
                <strong>Zugriff über eduPersonAffiliation</strong><br />Diese Option erlaubt Zugriff für breite Personengruppen der Institution. eduPersonAffiliation ist ein technisches Attribut aus dem Identity- und Access-Management, das beschreibt, in welcher Beziehung ein Benutzer*innen-Account zur Institution steht. In PHAIDRA werden folgende Kategorien verwendet:
                <ul>
                  <li>member: alle Angehörigen der Institution</li>
                  <li>staff: Mitarbeiter*innen</li>
                  <li>student: Studierende</li>
                  <li>faculty: Lehrpersonal</li>
                </ul>
                Eine Person kann mehrere eduPersonAffiliations gleichzeitig haben. So ist z.B. jede Person mit der Affiliation student, staff oder faculty automatisch auch member.<br />
                Wichtig: Gast-Accounts (z. B. externe Kooperationspartner*innen ohne formelle Zugehörigkeit zur Institution) verfügen über keine eduPersonAffiliation der Institution und können über diese Option daher nicht berücksichtigt werden.
              </li>
              <li><strong>Zugriff für Organisationseinheiten der eigenen Institution</strong><br />Hier kann der Zugriff auf bestimmte institutionelle Organisationseinheiten beschränkt werden (z.B. die gesamte Universität, einzelne Institute, Fakultäten oder Einrichtungen). Die Auswahl erfolgt über ein Drop-down-Menü oder die hierarchische Ansicht.</li>
              <li><strong>Zugriff für vordefinierte Gruppen</strong><br />Wenn in PHAIDRA Gruppen eingerichtet wurden (z. B. für Projektteams), können diese ausgewählt werden. Der Zugriff kann dann für alle Mitglieder der Gruppe gewährt werden. Weitere Informationen finden Sie in Kapitel 11 Gruppen.</li>
            </ul>

            <h4>6.2.3. Vorschau</h4>
            <p>Im Reiter Vorschau des Editors wird eine Voransicht der eingegebenen Metadaten angezeigt. Dieser Schritt dient der Kontrolle, bevor das Objekt endgültig erstellt wird.</p>
            <p>Was man hier überprüfen sollte: Sind alle Pflichtfelder korrekt ausgefüllt? Passen Titel, Beschreibung und Stichworte? Sind die Rollen (Personen/Institutionen) vollständig? Ist die richtige Organisationseinheit eingetragen? Stimmt die gewählte Lizenz? Wenn alles stimmt: Auf Hochladen klicken, um das Objekt endgültig zu erstellen.</p>
            <p>Erst mit diesem Schritt wird das Objekt in PHAIDRA gespeichert, mit einer PHAIDRA-URL und einem Handle versehen, öffentlich (oder entsprechend der Zugangsberechtigungen) sichtbar, und im Reiter Meine Objekte der Navigationsleiste angezeigt.</p>

            <h4>6.2.4. DOI-Import</h4>
            <p>Die Funktion DOI-Import ermöglicht es, Metadaten anhand eines bestehenden DOI aus DataCite und Crossref in den Metadateneditor von PHAIDRA zu übernehmen. Dies kann insbesondere bei bereits veröffentlichten Objekten hilfreich sein, um doppelte Eingaben zu vermeiden, z. B. bei Autor*innenangaben, Titeln oder Stichworten. Die Funktion befindet sich aktuell in der Test- und Weiterentwicklungsphase.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Im Metadateneditor den Reiter DOI-Import auswählen.</li>
              <li>Den vorhandenen DOI des Objekts eingeben.</li>
              <li>Klick auf Import → Verfügbare Metadaten aus DataCite bzw. Crossref werden angezeigt.</li>
              <li>Klick auf Load Form → Die ausgewählten Metadaten werden in den Metadateneditor von PHAIDRA übernommen.</li>
              <li>Die Metadaten im Editor prüfen, ggf. ergänzen oder korrigieren.</li>
              <li>Datei hinzufügen, Zugangsberechtigungen festlegen (falls nötig), Vorschau prüfen und das Objekt hochladen.</li>
            </ol>
            <p>Hinweis: Die importierten Metadaten sollten immer sorgfältig überprüft werden. Nicht alle Felder werden vollständig oder korrekt übernommen, und projektspezifische oder institutionelle Angaben müssen in der Regel manuell ergänzt werden.</p>

            <h3>6.3. Mit Vorlagen arbeiten</h3>
            <p>Metadatenvorlagen sind eine große Hilfe, wenn mehrere Objekte mit denselben oder sehr ähnlichen Metadaten archiviert werden sollen. Die Vorteile von Vorlagen sind:</p>
            <ul>
              <li><strong>Zeitersparnis</strong><br />Wiederkehrende Metadaten müssen nicht jedes Mal neu eingegeben werden.</li>
              <li><strong>Konsistenz</strong><br />Alle Objekte eines Projekts oder einer Sammlung erhalten dieselbe Metadatenstruktur und dieselben standardisierten Angaben.</li>
              <li><strong>Fehlerreduktion</strong><br />Weniger Wiederholung → weniger Tippfehler, weniger fehlende Informationen.</li>
            </ul>

            <h4>6.3.1. Vorlage erstellen</h4>
            <p>Das Erstellen einer Vorlage erfolgt direkt im Metadateneditor.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden in PHAIDRA.</li>
              <li>Klick auf den Reiter Hochladen in der Navigationsleiste.</li>
              <li>Klick auf Neues Objekt erstellen.<br />Wichtig: KEINE Datei hinzufügen! Eine Vorlage darf keine Datei beinhalten.</li>
              <li>Metadaten ausfüllen: alle Felder eintragen, die für mehrere Objekte gleich sein sollen (z.B. Beschreibung, Rolle, Schlagwort (ÖFOS), Organisationseinheit, Lizenz, Projektinformationen). Felder, die sich je nach Objekt unterscheiden (z.B. Titel, Stichworte), bleiben leer.</li>
              <li>Nach unten scrollen und – statt Hochladen – Als neue Vorlage speichern (links unten) auswählen.</li>
              <li>Bezeichnung für die Vorlage vergeben.</li>
              <li>Klick auf Speichern.</li>
            </ol>
            <p>Damit ist die Vorlage erstellt und erscheint im Reiter Vorlagen in der Navigationsleiste.</p>

            <h4>6.3.2. Vorlage öffnen und verwenden</h4>
            <p>Es gibt zwei Wege, eine Vorlage in den Metadateneditor zu laden:</p>
            <p><strong>Option 1: Über den Reiter Vorlagen</strong></p>
            <ol>
              <li>Anmelden in PHAIDRA.</li>
              <li>Klick auf den Reiter Vorlagen in der Navigationsleiste.</li>
              <li>Vorlage auswählen → Klick auf Laden.</li>
            </ol>
            <p><strong>Option 2: Über den Reiter Hochladen</strong></p>
            <ol>
              <li>Anmelden in PHAIDRA.</li>
              <li>Klick auf den Reiter Hochladen in der Navigationsleiste.</li>
              <li>Klick auf Vorlage öffnen → Übersicht aller eigenen Vorlagen erscheint.</li>
              <li>Vorlage auswählen → Klick auf Laden.</li>
            </ol>
            <p>Anschließend öffnet sich der Metadateneditor mit allen vorausgefüllten Feldern der Vorlage.</p>
            <p>Jetzt erfolgt der normale Upload-Prozess:</p>
            <ol>
              <li>Datei hinzufügen.</li>
              <li>Metadaten ergänzen, die für dieses spezifische Objekt individuell sind.</li>
              <li>Zugangsberechtigungen vergeben (falls notwendig).</li>
              <li>Vorschau prüfen.</li>
              <li>Klick auf Hochladen.</li>
            </ol>
            <p>Das Objekt ist nun in PHAIDRA gespeichert, gemäß den Zugriffseinstellungen veröffentlicht und erscheint im Reiter Meine Objekte in der Navigationsleiste.</p>

            <!-- 7 -->

        </section>

        <section v-show="isChapter('s7')">
        <h2 id="s7">7. Open Educational Resources (OER) in PHAIDRA</h2>
            <p>OER sind laut UNESCO „Lehr-, Lern- und Forschungsressourcen in Form jeden Mediums, digital oder anderweitig, die gemeinfrei sind oder unter einer offenen Lizenz veröffentlicht wurden, welche den kostenlosen Zugang sowie die kostenlose Nutzung, Bearbeitung und Weiterverbreitung durch Andere ohne oder mit geringfügigen Einschränkungen erlaubt.“ (Pariser Erklärung zu OER, 2012)</p>
            <p>PHAIDRA unterstützt diesen Ansatz durch einen eigenen Upload-Workflow für OER, der sicherstellt, dass Bildungsressourcen offen lizenziert und korrekt beschrieben werden.</p>

            <h3>7.1. OER in PHAIDRA hochladen</h3>
            <p>Der Upload von OER erfolgt ebenfalls über den Metadateneditor, unterscheidet sich jedoch in einigen wesentlichen Punkten vom regulären Upload. Alle im Folgenden nicht näher beschriebenen Schritte und Felder entsprechen dem normalen Uploadprozess (siehe Kapitel 6 Objekte erstellen).</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Klick auf den Reiter Hochladen in der Navigationsleiste.</li>
              <li>Klick auf Open Educational Resources (OER) hochladen → Metadateneditor öffnet sich.</li>
              <li>Learning Object Type auswählen (siehe unten).</li>
              <li>Datei hinzufügen.</li>
              <li>Metadatenfelder ausfüllen und (optional) Zielgruppe angeben (siehe unten).</li>
              <li>Lizenz-Option auswählen (siehe unten).</li>
              <li>Vorschau der Metadaten überprüfen.</li>
              <li>Klick auf Hochladen.</li>
            </ol>
            <p><strong>Learning Object Type*</strong></p>
            <p>Beim Upload eines OER muss verpflichtend ein Learning Object Type angegeben werden. Dieses Metadatum beschreibt die didaktische Art der Bildungsressource. Zur Auswahl stehen: Abbildung, Arbeitsmaterial, Audio, Daten, Experiment, Fallstudie, Fragebogen, Grafik, Karte, Kurs, Lehrbuch, Lernkontrolle, Lernspiel, Musiknoten, Nachschlagewerk, Portal, Präsentation, Simulation, Skript, Softwareanwendung, Sonstiges, Textdokument, Übung, Unterrichtsplanung, Video, Webseite.</p>
            <p><strong>Zielgruppe</strong></p>
            <p>Optional kann die Zielgruppe der Ressource angegeben werden. Dieses Feld unterstützt die pädagogische Einordnung, ist jedoch nicht verpflichtend. Es handelt sich um ein Freitextfeld. Mögliche Angaben sind z.B.: Bachelorstudierende, Masterstudierende, Lehramtsstudierende, Fortgeschrittene oder Lehrende.</p>
            <p><strong>Lizenz*</strong></p>
            <p>Da es sich um OER handelt, stehen im Lizenzfeld ausschließlich offene Creative-Commons-Lizenzen zur Auswahl:</p>
            <ul>
              <li>CC BY 4.0 International</li>
              <li>CC BY-SA 4.0 International</li>
              <li>CC BY-NC 4.0 International</li>
              <li>CC BY-NC-SA 4.0 International</li>
            </ul>
            <p>Andere Lizenzoptionen (z. B. Alle Rechte vorbehalten) sind hier nicht verfügbar.</p>
            <p>Hinweis: Die Wahl der Lizenz bestimmt, wie die OER weiterverwendet, angepasst und verbreitet werden darf. Rechtliche Fragen sollten daher vor dem Upload geklärt werden.</p>
            <p><strong>Zugangsbeschränkungen (nicht verfügbar)</strong></p>
            <p>Beim OER-Upload steht der Reiter Zugangsberechtigungen nicht zur Verfügung. Begründung: OER sollen offen zugänglich sein, Zugangsbeschränkungen würden dem OER-Prinzip widersprechen. Alle OER in PHAIDRA sind daher öffentlich zugänglich (Preview und Download). Die Metadaten sind – wie bei allen PHAIDRA-Objekten – öffentlich sichtbar.</p>

            <!-- 8 -->

        </section>

        <section v-show="isChapter('s8')">
        <h2 id="s8">8. Objekte nachträglich bearbeiten</h2>
            <p>Digitale Objekte in PHAIDRA können auch nach dem Upload angepasst oder erweitert werden. Dazu gehören Änderungen an den Metadaten, das Hinzufügen des Objekts zu Collections oder das Herstellen von Verbindungen zu anderen Objekten. Ebenso können Zugangsbeschränkungen vergeben, verändert oder aufgehoben werden. Alle Bearbeitungsfunktionen stehen ausschließlich Eigentümer*innen eines Objekts zur Verfügung.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
            </ol>
            <p>Dort stehen – je nach Objekttyp – verschiedene Bearbeitungsoptionen zur Verfügung:</p>
            <ul>
              <li>Metadaten editieren,</li>
              <li>Zu einer Collection hinzufügen,</li>
              <li>Verwandtes Objekt hochladen,</li>
              <li>Zugangsberechtigungen,</li>
              <li>Verbindungen.</li>
            </ul>
            <p>Die folgenden Unterkapitel beschreiben diese Funktionen im Detail.</p>

            <h3>8.1. Metadaten bearbeiten</h3>
            <p>Nach dem Upload können die Metadaten von eigenen Objekten aktualisiert, korrigiert oder erweitert werden. Dies ist besonders nützlich, wenn sich Informationen ändern, neue Erkenntnisse vorliegen oder Zusatzangaben ergänzt werden sollen. Die Bearbeitung betrifft ausschließlich die Metadaten, nicht jedoch die Datei selbst.</p>
            <p><strong>Typische Anwendungsfälle für die Metadatenbearbeitung</strong></p>
            <ul>
              <li>Ergänzen einer ausführlicheren Beschreibung, weiterer Rollen oder bibliografischer Details, wenn das Objekt Teil einer Publikation wurde;</li>
              <li>Hinzufügen persistenter Identifikatoren (z.B. DOIs), die nachträglich vergeben wurden oder beim Upload noch nicht bekannt waren;</li>
              <li>Hinzufügen mehrsprachiger Metadaten;</li>
              <li>Präzisieren der Klassifikation über zusätzliche ÖFOS-Begriffe;</li>
              <li>Hinzufügen von Zitationen neu veröffentlichter Artikel;</li>
              <li>Aktualisieren von Links;</li>
              <li>Korrigieren von Tippfehlern; usw.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf Metadaten editieren → Der Metadateneditor öffnet sich, in derselben Struktur wie beim ursprünglichen Upload.</li>
              <li>Bearbeitung(en) vornehmen.</li>
              <li>Unten im Editor auf Speichern klicken → Die Detailansicht wird aktualisiert, die Änderungen sind unmittelbar sichtbar.</li>
            </ol>
            <p><strong>Welche Metadaten können bearbeitet werden?</strong></p>
            <p>Grundsätzlich können alle inhaltlichen Metadatenfelder geändert werden: Titel und Untertitel, Beschreibung, Stichworte, Rolle, ÖFOS-Klassifikation, Organisationseinheit und weitere (optionale) Felder.</p>
            <p>Die Informationen in diesen Metadatenfeldern können korrigiert oder ergänzt, die Felder selbst dupliziert oder erweitert werden. Alle Änderungen werden nach dem Speichern sofort wirksam.</p>
            <p><strong>Welche Felder können nicht bearbeitet werden?</strong></p>
            <p>Bestimmte Metadaten sind aus rechtlichen oder technischen Gründen nachträglich nicht mehr veränderbar:</p>
            <p><strong>Ressourcentyp (technischer Objekttyp)</strong><br />Der technische Objekttyp (Bild, Audio, Video, PDF-Dokument, Sonstige Dokumente/Daten, Collection) ist nach dem Upload fixiert. Das entsprechende Feld ist im Editor ausgegraut.</p>
            <p><strong>Lizenz</strong><br />Lizenzen können nach dem Upload grundsätzlich nicht geändert werden. Es gibt nur eine Ausnahme: Der Umstieg von Alle Rechte vorbehalten auf eine offene Lizenz bzw. die Public Domain Mark ist möglich und erlaubt (wenn es die rechtliche Situation ermöglicht). Von einer offenen Lizenz auf Alle Rechte vorbehalten umzusteigen oder zwischen verschiedenen Lizenzen zu wechseln, ist allerdings nicht möglich. Grund: Rechtssicherheit für Nutzer*innen und klare Wiederverwendungsbedingungen.</p>
            <p>Hinweis: Metadatenänderungen erzeugen keine neue Version des Objekts. Versionierung erfolgt nur durch das Hochladen einer neuen Datei (siehe Kapitel 8 Objekte nachträglich bearbeiten → 8.3.).</p>
            <p><strong>DOI nachträglich in die Metadaten eintragen</strong></p>
            <p>Wenn für ein Objekt nach dem Upload ein DOI vergeben wurde, muss dieser manuell in die Metadaten des Objekts eingetragen werden.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf Metadaten editieren → Der Metadateneditor öffnet sich.</li>
              <li>Im Metadateneditor auf + Metadatenfeld hinzufügen klicken.</li>
              <li>Aus der Liste das Feld Alternativer Identifikator auswählen und hinzufügen.</li>
              <li>Im Feld Typ des Identifikators die Option DOI auswählen (in der Regel ist diese bereits voreingestellt).</li>
              <li>Im Feld Identifikator den DOI eintragen.</li>
              <li>Klick auf Speichern.</li>
            </ol>
            <p>Nach dem Speichern wird der DOI in den Metadaten des Objekts hinterlegt und automatisch im Bereich Zitierfähige Links angezeigt.</p>
            <p>Weitere Informationen zu DOIs finden Sie in Kapitel 5 Persistente Identifikatoren in PHAIDRA.</p>

            <h4>8.1.1. Metadaten mehrerer Objekte bearbeiten</h4>
            <p>Power User und Administrator*innen können dieselbe Metadatenänderung sicher auf mehrere Suchergebnisse anwenden. Wählen Sie die Objekte unter Suchen oder Meine Objekte aus, öffnen Sie Auswahl und wählen Sie Metadaten bearbeiten.</p>
            <ol>
              <li>Fügen Sie unter Zu entfernende Felder / Werte alle Feldwerte hinzu, die entfernt werden sollen. Ein Wert wird nur bei exakter Übereinstimmung entfernt.</li>
              <li>Fügen Sie unter Hinzuzufügende Felder / Werte alle neuen Feldwerte hinzu. Bereits vorhandene gleiche Werte werden nicht dupliziert.</li>
              <li>Um einen Wert zu ersetzen, fügen Sie dasselbe Feld in beiden Formularen hinzu und tragen Sie dort den alten bzw. neuen Wert ein. Der neue Wert wird nur hinzugefügt, wenn der alte Wert vorhanden ist.</li>
              <li>Klicken Sie auf Weiter, prüfen Sie die Liste der berechtigten Objekte und klicken Sie auf Starten. Benutzer*innen ohne Administratorrolle können nur eigene ausgewählte Objekte bearbeiten.</li>
            </ol>
            <p>Die Liste zeigt erfolgreich bearbeitete, fehlgeschlagene und übersprungene Objekte. Stoppen pausiert die Warteschlange nach dem aktuellen Objekt; Weiter setzt sie fort. Der Fortschritt bleibt im Browser erhalten, bis Editor schließen gewählt wird. Titel, alternative Identifikatoren, Ressourcentypen und technische Felder stehen für die Massenbearbeitung nicht zur Verfügung. Außer für Administrator*innen kann eine Lizenz nur geändert werden, wenn aktuell Alle Rechte vorbehalten ausgewählt ist.</p>
            <p><strong>Strukturierte Metadatenfelder</strong><br />Bei Feldern, die aus mehreren verschachtelten Werten bestehen, muss die vollständige Struktur übereinstimmen. Die Reihenfolge von Objektschlüsseln und Listeneinträgen hat keinen Einfluss auf den Vergleich; aufgelöste Anzeigebezeichnungen werden ignoriert. Eine teilweise Übereinstimmung einzelner Unterfelder wird nicht unterstützt. Wird zum Beispiel nur der Titel eines Werts im Feld Ist enthalten in angegeben, stimmt dieser nicht mit einem vorhandenen Wert überein, der zusätzlich Verlag, Reihe, Rollen oder Identifikatoren enthält. Zum Entfernen oder Ersetzen muss der vollständige strukturierte Wert eingegeben werden. Dieser vorsichtige Vergleich verhindert, dass umfangreichere Metadaten versehentlich entfernt werden.</p>

            <h3>8.2. Objekt zu einer Collection hinzufügen</h3>
            <p>Digitale Objekte können einer oder mehreren Collections zugeordnet werden. Dies kann ebenfalls über den Bearbeitungsbereich eines Objekts geschehen. Da Collections eine zentrale Strukturierungsfunktion in PHAIDRA einnehmen, werden die Details zur Arbeit mit Collections ausführlich in Kapitel 9 Collections behandelt.</p>
            <p>Im Folgenden wird kurz beschrieben, wie Sie ein Objekt aus der Detailansicht heraus einer Collection hinzufügen können.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf zur Collection hinzufügen.</li>
              <li>Ziel-Collection auswählen.</li>
            </ol>
            <p>Das Objekt wird sofort Mitglied der Collection. In der Detailansicht des Objekts erscheint im Informations- und Funktionsbereich (rechts) der Kasten Objekt ist Mitglied von … . Hier werden alle Collections angezeigt, zu denen das Objekt gehört. Ein Klick darauf führt direkt zur jeweiligen Collection.</p>

            <h3>8.3. Verwandtes Objekt hochladen</h3>
            <p>PHAIDRA ermöglicht es, ausgehend von einem bestehenden digitalen Objekt ein neues, damit verbundenes Objekt zu erstellen. Dies ist besonders nützlich, wenn zwei digitale Objekte inhaltlich, technisch oder strukturell zusammengehören (z. B. Vorder- und Rückseite eines Digitalisats, alternative Formate, neue Versionen, ergänzende Materialien).</p>
            <p><strong>Verfügbare Verbindungstypen</strong></p>
            <ul>
              <li><strong>… bezieht sich auf …</strong><br />Sehr allgemeine, flexible Relation; geeignet für ergänzende Materialien (z.B. ein Supplement, zusätzliche Daten, zugehörige Dokumentation).</li>
              <li><strong>… ist Rückseite von …</strong><br />Für Digitalisate physischer Objekte mit Vorder- und Rückseite (z.B. Münzen, Postkarten, Handschriftenseiten).</li>
              <li><strong>… ist Vorschaubild von …</strong><br />Wenn ein separates Bild als Thumbnail oder Repräsentation dienen soll.</li>
              <li><strong>… ist neue Version von …</strong><br />Für Versionierungen (z.B. korrigierte Datensätze, aktualisierte Dokumente, überarbeitete Berichte).</li>
              <li><strong>… ist alternatives Format von …</strong><br />Wenn der gleiche Inhalt in einem anderen technischen Format vorliegt.</li>
              <li><strong>… ist alternative Version von …</strong><br />Für inhaltlich verwandte, aber nicht zwingend sequenziell versionierte Objekte (z.B. adaptierte Fassungen, Übersetzungen).</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf Verwandtes Objekt hochladen → Es erscheint ein Fenster mit den verschiedenen Verbindungstypen, die bestimmen, wie das neue Objekt mit dem bestehenden verknüpft wird.</li>
              <li>Gewünschten Verbindungstyp auswählen.</li>
              <li>Klick auf Weiter → Der Metadateneditor öffnet sich, wie beim regulären Upload.</li>
              <li>Datei des neuen Objekts hinzufügen.</li>
              <li>Metadatenfelder ausfüllen.</li>
              <li>Zugangsberechtigungen (optional) vergeben.</li>
              <li>Vorschau prüfen.</li>
              <li>Klick auf Speichern.</li>
            </ol>
            <p>Mit dem Abschluss des Uploads wird das neue Objekt automatisch mit dem Ausgangsobjekt verknüpft. Die erzeugte Verbindung erscheint in der Detailansicht des digitalen Objekts im Informations- und Funktionsbereich (rechts) im entsprechenden Abschnitt, z.B. Versionen oder ist Rückseite von (die genaue Anzeigeart hängt vom gewählten Verbindungstyp ab). Zusätzlich zeigt auch das neu erstellte Objekt die Beziehung zurück auf das Ausgangsobjekt (bidirektionale Darstellung).</p>

            <h3>8.4. Zugangsberechtigungen bearbeiten</h3>
            <p>Die Zugangsberechtigungen eines Objekts können nachträglich geändert werden – vorausgesetzt, Sie sind Eigentümer*in des Objekts. Änderungen betreffen ausschließlich den Zugang zur Datei (Preview und Download), nicht jedoch die Metadaten, die stets öffentlich sichtbar bleiben.</p>
            <p>Über die Funktion Zugangsberechtigungen können Sie neue Beschränkungen vergeben, bestehende Beschränkungen anpassen, ein Ablaufdatum setzen oder ändern, Beschränkungen vollständig aufheben. Alle verfügbaren Optionen sowie deren Bedeutung sind vollständig erläutert in Kapitel 6 Objekte erstellen → 6.2.2. Dort finden Sie u. a.: Unterschiede zwischen den Zugriffstypen, Optionen für Einzelpersonen, Gruppen und Organisationseinheiten, sowie Verhalten beim Setzen von Ablaufdaten.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf Zugangsberechtigungen → Der Metadateneditor öffnet sich im Reiter Zugangsberechtigungen.</li>
              <li>Bearbeitung(en) vornehmen.</li>
              <li>Klick auf Speichern → Die Änderungen werden unmittelbar aktiv.</li>
            </ol>

            <h4>8.4.1. Zugangsberechtigungen mehrerer Objekte bearbeiten</h4>
            <p>Power User und Administrator*innen können Zugangsbeschränkungen sicher auf mehrere Suchergebnisse anwenden. Wählen Sie die Objekte unter Suchen oder Meine Objekte aus, öffnen Sie Auswahl und wählen Sie Zugangsberechtigungen bearbeiten.</p>
            <ol>
              <li>Definieren Sie unter Zu entfernende Zugangsbeschränkungen die exakt zu entfernenden Regeln.</li>
              <li>Definieren Sie unter Hinzuzufügende Zugangsbeschränkungen die neuen Regeln. Bereits vorhandene gleiche Regeln werden nicht dupliziert.</li>
              <li>Um eine Regel zu ersetzen oder ihr Ablaufdatum zu ändern, fügen Sie denselben Regeltyp in beiden Formularen hinzu und tragen Sie dort die alte bzw. neue Regel ein. Die neue Regel wird nur hinzugefügt, wenn die alte Regel vorhanden ist.</li>
              <li>Klicken Sie auf Weiter, prüfen Sie die Liste der berechtigten Objekte und klicken Sie auf Starten. Benutzer*innen ohne Administratorrolle können nur eigene ausgewählte Objekte bearbeiten. Collections werden ausgeschlossen, weil ihre Metadaten nicht zugangsbeschränkt werden können.</li>
            </ol>
            <p>Eine Regel stimmt nur überein, wenn Regeltyp, Wert und Ablaufdatum gleich sind. Eine Regel ohne Ablaufdatum stimmt daher nicht mit derselben Regel mit Ablaufdatum überein. Die Liste kennzeichnet erfolgreich bearbeitete, fehlgeschlagene und übersprungene Objekte. Stoppen pausiert die Warteschlange nach dem aktuellen Objekt; Weiter setzt sie fort. Der Fortschritt bleibt im Browser erhalten, bis Editor schließen gewählt wird.</p>

            <h3>8.5. Verbindungen zu anderen Objekten herstellen</h3>
            <p>Während über die Funktion Verwandtes Objekt hochladen (siehe Kapitel 8 Objekte nachträglich bearbeiten → 8.3.) ein neues verwandtes Objekt erstellt wird, ermöglicht die Funktion Verbindungen das Herstellen einer Beziehung zu einem bereits bestehenden Objekt in PHAIDRA. Damit können inhaltliche, technische oder strukturelle Zusammenhänge nachträglich sichtbar gemacht werden – unabhängig vom Zeitpunkt des Uploads.</p>
            <p><strong>Verfügbare Verbindungstypen</strong></p>
            <ul>
              <li><strong>… bezieht sich auf …</strong><br />Sehr allgemeine, flexible Relation; geeignet für ergänzende Materialien (z.B. ein Supplement, zusätzliche Daten, zugehörige Dokumentation).</li>
              <li><strong>… ist Rückseite von …</strong><br />Für Digitalisate physischer Objekte mit Vorder- und Rückseite (z.B. Münzen, Postkarten, Handschriftenseiten).</li>
              <li><strong>… ist Vorschaubild von …</strong><br />Wenn ein separates Bild als Thumbnail oder Repräsentation dienen soll.</li>
              <li><strong>… ist neue / ältere Version von …</strong><br />Für Versionierungen (z.B. korrigierte Datensätze, aktualisierte Dokumente, überarbeitete Berichte).</li>
              <li><strong>… ist alternatives Format von …</strong><br />Wenn der gleiche Inhalt in einem anderen technischen Format vorliegt.</li>
              <li><strong>… ist alternative Version von …</strong><br />Für inhaltlich verwandte, aber nicht zwingend sequenziell versionierte Objekte (z.B. adaptierte Fassungen, Übersetzungen).</li>
              <li><strong>… hat Collection-Mitglieder …</strong><br />Für das Hinzufügen von Sub-Collections zu einer bestehenden Collection (für strukturierte Sammlungen).</li>
              <li><strong>… hat Mitglieder …</strong><br />Für das Hinzufügen anderer Objekte zu einer bestehenden Collection.</li>
              <li><strong>… hat Track …</strong><br />Für das Hinzufügen von Untertiteldateien oder Transkripten.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das betreffende Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Klick auf Verbindungen → Es erscheint ein Fenster zur Eingabe des Relationstyps, der bestimmt, wie das Objekt mit einem bestehenden anderen Objekt verknüpft wird.</li>
              <li>Gewünschten Relationstyp auswählen.</li>
              <li>In der Suchleiste Objektsuche rechts daneben das gewünschte Objekt per Freitextsuche und Objektnummer (o:1234567) finden und auswählen.</li>
              <li>Klick auf Hinzufügen.</li>
            </ol>
            <p>Nach erfolgreichem Anlegen der Verbindung erscheint kurz ein grünes Bestätigungsfeld (Relationship successfully added) und die neue Verbindung wird in einer Übersicht im selben Fenster angezeigt. Über das rote Papierkorb-Icon kann sie jederzeit wieder gelöscht werden.</p>
            <p>Nach Klick auf Zurück zur Detailansicht wird die Objektseite erneut geladen. Dort erscheint die erzeugte Verbindung nun im Informations- und Funktionsbereich (rechts) im entsprechenden Abschnitt, z.B. Versionen oder ist Rückseite von (die genaue Anzeigeart hängt vom gewählten Verbindungstyp ab). Zusätzlich zeigt auch das neu erstellte Objekt die Beziehung zurück auf das Ausgangsobjekt (bidirektionale Darstellung).</p>

            <!-- 9 -->

        </section>

        <section v-show="isChapter('s9')">
        <h2 id="s9">9. Collections</h2>
            <p>Collections sind strukturelle Objekte in PHAIDRA, die dazu dienen, digitale Objekte in einen sinnvollen Zusammenhang zu bringen. Im Gegensatz zu Archivordnern oder Containern enthalten Collections keine Dateien, sondern ausschließlich Metadaten und Verweise (Links) auf andere PHAIDRA-Objekte (sogenannte Mitglieder der Collection).</p>
            <p>Collections eignen sich insbesondere für:</p>
            <ul>
              <li>thematische Gruppierungen,</li>
              <li>die Darstellung von Forschungsergebnissen,</li>
              <li>die Strukturierung heterogener Materialien,</li>
              <li>Lehrmaterialien und Kursunterlagen,</li>
              <li>digitale Sammlungen aus Projekten oder Archiven.</li>
            </ul>
            <p>Hinweis: Die Objekte, die einer oder mehrerer Collections zugeordnet sind, bleiben vollständig eigenständig. Sie behalten ihre eigenen Metadaten, Identifikatoren, Zugriffsrechte und Lizenzen.</p>

            <h3>9.1. Collection erstellen</h3>
            <p>Collections werden – wie Einzelobjekte oder Archivordner – über den regulären Upload-Workflow in PHAIDRA erstellt (siehe Kapitel 6 Objekte erstellen → 6.2.). Der Prozess beginnt daher genauso wie bei jedem anderen Objekt. Die eigentlichen Unterschiede zeigen sich erst im Metadateneditor.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Im Navigationsmenü den Reiter Hochladen auswählen.</li>
              <li>Klick auf Neues Objekt erstellen → Der Metadateneditor öffnet sich.</li>
              <li>Objekttyp Collection wählen.</li>
            </ol>
            <p>Ab hier unterscheiden sich Collections in mehreren Punkten von Objekten, die Dateien enthalten.</p>
            <p><strong>Collection-spezifische Eigenschaften im Metadateneditor</strong></p>
            <p>Der Metadateneditor bietet wie gewohnt die drei Reiter Metadaten, Zugangsberechtigungen, Vorschau und DOI-Import. Viele Funktionen sind identisch mit dem Erstellen eines Einzelobjekts, jedoch gelten folgende wichtige Unterschiede:</p>
            <p><strong>Keine Datei hochladen</strong></p>
            <p>Collections enthalten keine eigene Datei. Daher entfallen im Reiter Metadaten das Feld Datei zum Hochladen und der inhaltliche Objekttyp (z.B. Fotografie, Interview, Dataset etc.). Collections bestehen ausschließlich aus Metadaten und Verweisen auf andere Objekte.</p>
            <p><strong>Pflichtfelder für Collections</strong></p>
            <p>Folgende Metadaten müssen auch bei Collections ausgefüllt werden (analog zu Einzelobjekten; siehe Kapitel 6 Objekte erstellen → 6.2.1.1.):</p>
            <ul>
              <li>*Titel</li>
              <li>*Beschreibung</li>
              <li>*Stichworte</li>
              <li>*Rolle (Personen und/oder Institutionen)</li>
              <li>*Organisationseinheit</li>
            </ul>
            <p>Nicht vorhanden bzw. nicht erforderlich ist das Feld Lizenz, da Collections keine eigenen Dateien enthalten (Rechte werden ausschließlich auf Ebene der Mitgliederobjekte vergeben).</p>
            <p><strong>Optionale Metadatenfelder</strong></p>
            <p>Alle optionalen Felder (siehe Kapitel 6 Objekte erstellen → 6.2.1.2.) können auch bei Collections verwendet werden, z. B. Projektdaten, bibliografische Angaben, Terminologiedienste oder Barrierefreiheitsinformationen. Eine Collection kann daher ebenso detailliert beschrieben werden wie jedes andere Objekt.</p>
            <p><strong>Vorschau</strong></p>
            <p>Der Reiter Vorschau zeigt eine Zusammenfassung aller Metadaten, bevor die Collection erstellt wird. Wenn alles korrekt ist: Klick auf Hochladen → Die Collection wird erstellt und erhält eine PHAIDRA-URL und einen Handle. Nach dem Hochladen ist sie sofort sichtbar (sofern nicht anders beschränkt) und erscheint unter Meine Objekte. Sie enthält noch keine Mitglieder — diese müssen im nächsten Schritt hinzugefügt werden (siehe Kapitel 9 Collections → 9.2.1.).</p>

            <h3>9.2. Mitglieder verwalten</h3>
            <p>Eine Collection ist erst dann vollständig, wenn ihr digitale Objekte oder Sub-Collections hinzugefügt wurden. Daher bietet PHAIDRA Funktionen, um Objekte hinzuzufügen, zu entfernen oder ihre Reihenfolge innerhalb der Collection zu ändern.</p>

            <h4>9.2.1. Objekte zu einer Collection hinzufügen</h4>
            <p>PHAIDRA bietet zwei Optionen, digitale Objekte oder andere Collections zu einer Collection hinzuzufügen:</p>
            <ul>
              <li>über die Auswahl von Objekten oder anderen Collections im Reiter Meine Objekte oder in der Suche (geeignet für mehrere Objekte/Sub-Collections auf einmal),</li>
              <li>direkt aus der Detailansicht eines Objekts oder einer anderen Collection (geeignet für einzelne Objekte/Sub-Collections).</li>
            </ul>
            <p>Um einer Collection selbständig digitale Objekte/Sub-Collections hinzufügen zu können, müssen Sie Eigentümer*in der Collection sein. Allerdings müssen Sie nicht Eigentümer*in der digitalen Objekte/Sub-Collections sein, die Sie zu einer Collection hinzufügen. Das heißt, auch fremde Objekte können in Ihre Collection aufgenommen werden (z. B. für kuratierte Sammlungen, thematische Übersichten, OER-Sammlungen usw.).</p>
            <p>Ein Objekt kann grundsätzlich in mehreren, verschiedenen Collections gleichzeitig Mitglied sein.</p>
            <p>Die Zuordnung zu einer Collection verändert das Objekt selbst nicht: Metadaten, Zugangsberechtigungen, Lizenz und persistenter Identifikator bleiben unverändert. Collections sind rein strukturelle Ebenen – sie schaffen Kontext, aber keine neuen Rechte oder neue Dateien.</p>
            <p>Collections können beliebig viele digitale Collections und Sub-Collections enthalten.</p>
            <p><strong>Workflow-Option 1: Objekte über Meine Objekte oder Suchen hinzufügen</strong></p>
            <p>Diese Option eignet sich besonders, wenn mehrere Objekte auf einmal zu einer Collection hinzugefügt werden sollen. Er funktioniert sowohl im Reiter Meine Objekte (für eigene Objekte) als auch im Reiter Suchen (für eigene und/oder fremde Objekte).</p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Je nach Bedarf: Reiter Meine Objekte öffnen (für eigene Objekte) oder Reiter Suchen öffnen (für eigene und/oder fremde Objekte).</li>
              <li>Über der Trefferliste den Button Suchergebnisse auswählen aktivieren → Es erscheinen Checkboxen vor den Objekten.</li>
              <li>Häkchen setzen bei allen Objekten, die in die Collection aufgenommen werden sollen.</li>
              <li>Unterhalb der Suchleiste Klick auf den Button Auswahl (…).</li>
              <li>Die Option zur Collection hinzufügen wählen.</li>
              <li>Ziel-Collection auswählen → Die entsprechenden Objekte werden der ausgewählten Collection als Mitglieder hinzugefügt.</li>
            </ol>
            <p><strong>Workflow-Option 2: Objekte aus der Detailansicht heraus hinzufügen</strong></p>
            <p>Diese Option eignet sich, wenn ein einzelnes oder wenige Objekte gezielt in eine oder mehrere Collections aufgenommen werden sollen (siehe auch Kapitel 8 Objekte nachträglich bearbeiten → 8.2.). Sie ist nur für eigene Objekte möglich, da hier der Bearbeitungsbereich des Objekts verwendet wird.</p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Das gewünschte eigene Objekt in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen.</li>
              <li>Die Option zur Collection hinzufügen wählen (siehe Kapitel 8 Objekte nachträglich bearbeiten → 8.2.).</li>
              <li>Ziel-Collection auswählen → Das entsprechende Objekt wird der ausgewählten Collection als Mitglied hinzugefügt.</li>
            </ol>
            <p>In der Detailansicht des Objekts bzw. der Objekte erscheint nun im Informations- und Funktionsbereich (rechts) der Kasten Objekt ist Mitglied von. Dort werden alle Collections aufgelistet, zu denen das Objekt gehört bzw. die Objekte gehören. Ein Klick auf den Collection-Titel öffnet direkt die Detailansicht der entsprechenden Collection.</p>

            <h4>9.2.2. Objekte aus einer Collection entfernen</h4>
            <p>Das Entfernen von Mitglieder-Objekten ist für Eigentümer*innen der entsprechenden Collection jederzeit möglich und betrifft ausschließlich die Zuordnung der Objekte zur Collection, nicht die Objekte selbst. Die betroffenen Objekte bleiben weiterhin in PHAIDRA vorhanden und behalten ihre Metadaten, Identifikatoren, Zugriffsberechtigungen und Lizenzen.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Die entsprechende Collection in der Detailansicht öffnen.</li>
              <li>Nach unten zum Bereich Mitglieder scrollen. Neben jedem gelisteten Objekt befindet sich rechts ein rotes Papierkorb-Icon (aus Collection entfernen).</li>
              <li>Beim gewünschten Objekt auf das Papierkorb-Icon klicken → Die Zuordnung wird unmittelbar aufgehoben.</li>
            </ol>
            <p>Das Objekt wird dadurch nicht gelöscht, sondern lediglich aus dieser Collection entfernt.</p>

            <h4>9.2.3. Mitglieder sortieren</h4>
            <p>Die Reihenfolge der Mitglieder-Objekte einer Collection bestimmt, wie sie Benutzer*innen in der Detailansicht der entsprechenden Collection angezeigt wird. Sie kann bei Bedarf von der Eigentümerin bzw. dem Eigentümer der Collection geändert werden. PHAIDRA bietet dafür zwei unterschiedliche Sortiermethoden:</p>
            <ul>
              <li><strong>Drag &amp; Drop</strong><br />Visuelle Sortierung, ideal für kleinere Collections oder intuitive Neuordnung.</li>
              <li><strong>Texteingabe</strong><br />Sortierung über Positionsnummern, besonders geeignet für große Collections oder exakte Sortiervorgaben.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Die entsprechende Collection in der Detailansicht öffnen.</li>
              <li>Im Informations- und Funktionsbereich (rechts) nach unten zum Kasten Bearbeiten scrollen. Dort stehen zwei Sortiermethoden zur Verfügung:</li>
              <li>
                a) Mitglieder sortieren (Drag &amp; Drop)<br />Öffnet ein Fenster mit einer Liste aller Mitglieder. Jedes Objekt kann per Maus gezogen und verschoben werden.<br />
                b) Mitglieder sortieren (Texteingabe)<br />Öffnet eine Liste, in der die neue Reihenfolge anhand der persistenten Identifikatoren der Mitglieder vergeben werden kann.
              </li>
              <li>Klick auf Speichern → Die neue Reihenfolge ist sofort sichtbar.</li>
            </ol>

            <!-- 10 -->

        </section>

        <section v-show="isChapter('s10')">
        <h2 id="s10">10. Objektlisten</h2>
            <p>Objektlisten sind ein einfaches Hilfsmittel in PHAIDRA, um Suchergebnisse oder ausgewählte Objekte temporär zu sammeln und später wiederzufinden oder mit anderen zu teilen. Sie ermöglichen es, eine Auswahl von digitalen Objekten (Dateien, Archivordner, ...) und/oder Collections in einer Liste zu speichern und dafür einen Link zu erzeugen.</p>
            <p><strong>Typische Einsatzszenarien</strong></p>
            <ul>
              <li>Zusammenstellen interessanter Objekte für Kolleg*innen,</li>
              <li>Merkliste für eigene Recherche,</li>
              <li>Zwischenspeichern von Suchergebnissen,</li>
              <li>Vorbereitung einer späteren Collection.</li>
            </ul>
            <p>Objektlisten unterscheiden sich wesentlich von Collections: Sie weisen keine eigenen Metadaten oder persistente Identifikatoren auf, stellen keine strukturelle Ebene im Repositorium dar und erfüllen keine langfristige Archivfunktion. Dafür können sie schnell erstellt werden, sind jederzeit änderbar oder löschbar und dienen unterstützend der Recherche und besseren Übersicht.</p>

            <h3>10.1. Neue Objektliste erstellen</h3>
            <p>Die Arbeit mit Objektlisten ist nur nach Login möglich. Nach der Anmeldung erscheint in der Navigationsleiste der Reiter Objektlisten. Ein Klick darauf öffnet die Übersicht aller bereits angelegten Objektlisten.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Objektlisten in der Navigationsleiste auswählen.</li>
              <li>Klick auf Neue Objektliste erstellen.</li>
              <li>Eine Bezeichnung für die Objektliste eingeben.</li>
              <li>Klick auf Erstellen → Die neue Objektliste wird erstellt und erscheint sofort in der Übersicht.</li>
            </ol>

            <h3>10.2. Objekte zu einer Objektliste hinzufügen</h3>
            <p>Das Hinzufügen von Objekten zu einer Objektliste funktioniert ähnlich wie bei Collections (siehe Kapitel 9 Collections → 9.2.1.). Es können beliebig viele Objekte hinzugefügt werden, auch fremde Objekte (anderer Eigentümer*innen) können aufgenommen werden. Die Objekte selbst bleiben unverändert (keine Metadaten-, Lizenz- oder Rechteänderung).</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Suchen in der Navigationsleiste öffnen.</li>
              <li>Gewünschte Objekte oder Collections suchen.</li>
              <li>Den Button Suchergebnisse auswählen aktivieren.</li>
              <li>Checkboxen bei allen gewünschten Treffern setzen.</li>
              <li>Klick auf Auswahl (…) und zur Objektliste hinzufügen.</li>
              <li>Ziel-Objektliste auswählen → Die entsprechenden Objekte werden der ausgewählten Objektliste hinzugefügt.</li>
            </ol>

            <h3>10.3. Objektliste bearbeiten</h3>
            <p>Objektlisten können angepasst oder erweitert werden. Die Bearbeitung ist ausschließlich nach Login möglich und betrifft nur die Liste, nicht die darin enthaltenen Objekte selbst.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Objektlisten in der Navigationsleiste öffnen.</li>
              <li>In der Übersicht der Objektlisten neben der gewünschten Liste auf das Stift-Icon (Bearbeiten) klicken.<br />→ Die Objektliste wird geöffnet und zeigt eine Übersicht aller enthaltenen Objekte, jeweils mit Titel und persistentem Identifikator.<br />Für die Verwaltung der Objektliste stehen mehrere Funktionen zur Verfügung:</li>
              <li>
                a) Objekte aus der Objektliste entfernen<br />Neben jedem Objekt befindet sich ein rotes Papierkorb-Icon. Ein Klick auf das Icon entfernt das Objekt aus der Objektliste (das Objekt selbst bleibt weiterhin in PHAIDRA gespeichert).<br />
                b) Objekte gesammelt zu einer Collection hinzufügen<br />Über den Button Objekte zur Collection hinzufügen können alle Objekte der Objektliste auf einmal einer Collection hinzugefügt werden.<br />
                c) Öffentlichen Link zur Objektliste erstellen<br />Über den Button Öffentlichen Link erstellen kann ein Link zur Objektliste generiert werden. Dabei handelt es sich nicht um einen persistenten Identifikator, sondern einen einfachen Link, der sich beispielsweise als persönliche Merkliste oder für das Teilen mit Kolleg*innen eignet.
              </li>
            </ol>

            <h3>10.4. Objektliste löschen</h3>
            <p>Objektlisten können jederzeit gelöscht werden. Dabei wird die Objektliste vollständig entfernt, alle enthaltenen Objekte bleiben unverändert in PHAIDRA erhalten.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Objektlisten in der Navigationsleiste öffnen.</li>
              <li>In der Übersicht der Objektlisten neben der gewünschten Liste auf das rote Papierkorb-Icon (Löschen) klicken.<br />→ Ein Fenster zur Bestätigung des Löschauftrags öffnet sich.</li>
              <li>Klick auf Löschen → Die Objektliste wird gelöscht (die Objekte selbst bleiben weiterhin in PHAIDRA gespeichert).</li>
            </ol>

            <!-- 11 -->

        </section>

        <section v-show="isChapter('s11')">
        <h2 id="s11">11. Gruppen</h2>
            <p>Gruppen in PHAIDRA sind Benutzer*innengruppen, keine Objektgruppen. Sie dienen dazu, mehrere Personen zusammenzufassen, um Zugriffsrechte auf Objekte gemeinsam an diese Gruppe zu vergeben. Typische Anwendungsfälle sind Projektteams oder Arbeitsgruppen, die auf dieselben – zugangsbeschränkten – Objekte zugreifen können sollen. Die Arbeit mit Gruppen ist nur nach Login möglich.</p>
            <p>Nach der Anmeldung bei PHAIDRA erscheint in der Navigationsleiste der Reiter Gruppen. Ein Klick darauf öffnet die Übersicht aller Gruppen, die Sie erstellt haben.</p>

            <h3>11.1. Neue Gruppe erstellen</h3>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Gruppen in der Navigationsleiste öffnen → Die Gruppenübersicht öffnet sich.</li>
              <li>Klick auf Neue Gruppe erstellen.</li>
              <li>Eine Bezeichnung für die Gruppe eingeben.</li>
              <li>Klick auf Erstellen → Die Gruppe wird erstellt und in der Übersicht angezeigt, jeweils mit Bezeichnung, Erstellungsdatum und Datum der letzten Änderung.</li>
            </ol>

            <h3>11.2. Benutzer*innen zu einer Gruppe hinzufügen</h3>
            <p>Nach dem Erstellen einer Gruppe können Benutzer*innen hinzugefügt werden.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Gruppen in der Navigationsleiste öffnen → Die Gruppenübersicht öffnet sich.</li>
              <li>In der Gruppenübersicht neben der gewünschten Gruppe auf das Stift-Icon (Bearbeiten) klicken → Die Bearbeitungsansicht der Gruppe öffnet sich.</li>
              <li>Unterhalb der Liste auf Benutzernamensuche klicken → Ein Suchfenster öffnet sich.</li>
              <li>In der Suchleiste nach Benutzernamen (Accounts) suchen (Hinweis: Die Suche erfolgt nicht nach Personennamen).</li>
              <li>Den gewünschten Benutzernamen auswählen und auf Auswählen klicken → Die entsprechende Person wird zur Gruppe hinzugefügt.</li>
            </ol>

            <h3>11.3. Gruppen für Zugangsberechtigungen verwenden</h3>
            <p>Durch die Verwendung von Gruppen können einem bestimmten Kreis an Benutzer*innen Zugangsberechtigungen zu Objekten erteilt werden. Gruppen können sowohl beim Upload eines Objekts als auch nachträglich bei der Bearbeitung der Zugangsberechtigungen zum Einsatz kommen.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Je nach Bedarf entweder ein neues Objekt erstellen (siehe Kapitel 6 Objekte erstellen), oder ein bestehendes Objekt bearbeiten (siehe Kapitel 8 Objekte nachträglich bearbeiten).</li>
              <li>Im Metadateneditor des Objekts den Reiter Zugangsberechtigungen öffnen.</li>
              <li>Nach unten scrollen bis zum Bereich Zugriffsbeschränkung auf vorab definierte Gruppen → In der Liste werden alle Gruppen angezeigt, die Sie selbst erstellt haben.</li>
              <li>Die gewünschte Gruppe auswählen.</li>
              <li>Klick auf Bestätigen → Alle Mitglieder der ausgewählten Gruppe erhalten Zugriff auf das Objekt (Preview und Download).</li>
            </ol>
            <p>Nach dem Bestätigen erhalten etwaige neue Mitglieder, die später zur Gruppe hinzugefügt werden, automatisch Zugriff auf das Objekt. Entfernte Gruppenmitglieder verlieren den Zugriff entsprechend. Die Regel wirkt sofort und kann jederzeit wieder geändert oder entfernt werden.</p>
            <p>Hinweis: Eine detaillierte Beschreibung aller (anderen) Optionen im Reiter Zugangsberechtigungen finden Sie in Kapitel 6 Objekte erstellen → 6.2.2.</p>

            <h3>11.4. Benutzer*innen aus Gruppen entfernen</h3>
            <p>Benutzer*innen können jederzeit aus einer Gruppe entfernt werden. Dies wirkt sich unmittelbar auf alle Objekte aus, bei denen die entsprechende Gruppe für Zugangsberechtigungen verwendet wird.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Gruppen in der Navigationsleiste öffnen → Die Gruppenübersicht öffnet sich.</li>
              <li>Neben der gewünschten Gruppe auf das Stift-Icon (Bearbeiten) klicken → Die Bearbeitungsansicht der Gruppe öffnet sich und zeigt alle aktuellen Gruppenmitglieder.</li>
              <li>Neben der Person, die entfernt werden soll, auf das rote Papierkorb-Icon (Löschen) klicken → Die Benutzer*in wird sofort aus der Gruppe entfernt.</li>
            </ol>
            <p>Für die entfernte Person bzw. den Account entfällt der Zugriff auf alle Objekte, bei denen diese Gruppe als Zugriffsregel verwendet wird, unmittelbar. Die Objekte selbst bleiben unverändert. Andere Gruppenmitgliedschaften der Person bzw. des Accounts bleiben unberührt.</p>

            <h3>11.5. Gruppen löschen</h3>
            <p>Gruppen können vollständig gelöscht werden, wenn sie nicht mehr benötigt werden.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Anmelden bei PHAIDRA.</li>
              <li>Den Reiter Gruppen in der Navigationsleiste öffnen → Die Gruppenübersicht öffnet sich.</li>
              <li>Neben der gewünschten Gruppe auf das Papierkorb-Icon (Löschen) klicken.</li>
              <li>Den Vorgang durch Klick auf Löschen bestätigen → Die Gruppe wird vollständig entfernt.</li>
            </ol>
            <p>Hinweis: Beim Löschen einer Gruppe werden keine Objekte gelöscht. Zugriffsberechtigungen, die auf diese Gruppe verwiesen haben, werden ungültig → Die betroffenen Objekte sind danach entweder öffentlich zugänglich (falls keine andere Beschränkung besteht), oder durch andere Zugriffsregeln geschützt. Das Löschen einer Gruppe kann nicht rückgängig gemacht werden.</p>

            <!-- 12 -->

        </section>

        <section v-show="isChapter('s12')">
        <h2 id="s12">12. PHAIDRA Sandbox (Testumgebung)</h2>
            <p>Die PHAIDRA Sandbox ist eine nicht-öffentliche Testumgebung, in der Benutzer*innen das Hochladen, Beschreiben und Organisieren von Objekten in PHAIDRA üben können. Sie dient sowohl Benutzer*innen als auch dem Support ausschließlich zu Test-, Schulungs- und Demonstrationszwecken und ist kein Langzeitarchiv. Die Nutzung der PHAIDRA Sandbox ist besonders hilfreich beim erstmaligen Kennenlernen von PHAIDRA, zum Üben des Upload-Workflows und zum Testen von Metadaten- und Organisationsstrukturen.</p>

            <h3>12.1. Zugriff</h3>
            <p>Ob eine Sandbox zur Verfügung steht, unter welcher Adresse sie erreichbar ist und welche Netzwerkvoraussetzungen gelten, entscheidet das Repositorium.</p>
            <p>Die Anmeldung erfolgt mit demselben Account wie im Produktivsystem (siehe Kapitel 2 Login und Startseite → 2.1.).</p>

            <h3>12.2. Unterschiede zur Produktivinstanz</h3>
            <p>Die Sandbox entspricht in weiten Teilen der Produktivumgebung von PHAIDRA, weist jedoch einige wichtige Unterschiede auf:</p>
            <p><strong>Zugänglichkeit</strong><br />Inhalte in der Sandbox sind nicht öffentlich sichtbar. Die Sandbox ist ausschließlich für Test-, Schulungs- und Demonstrationszwecke gedacht.</p>
            <p><strong>Persistente Identifikatoren</strong><br />Objekte in der Sandbox erhalten keinen Handle und keinen DOI. Es werden ausschließlich interne Sandbox-URLs vergeben. Der Button, um DOIs für eigene Objekte anzufordern, ist nicht verfügbar.</p>
            <p><strong>OER-Upload</strong><br />Der spezielle OER-Upload-Workflow steht in der Sandbox nicht zur Verfügung.</p>
            <p><strong>Visuelle Unterscheidung</strong><br />Zur besseren Unterscheidung vom Produktivsystem ist die Benutzeroberfläche der Sandbox orange gestaltet, während PHAIDRA selbst in blauen Farbtönen gehalten ist.</p>

            <h3>12.3. Funktionsumfang</h3>
            <p>Folgende Funktionen sind – wie im Produktivsystem – verfügbar und können getestet werden:</p>
            <ul>
              <li>Hochladen von Dateien,</li>
              <li>Verwaltung von digitalen Objekten,</li>
              <li>Verwendung des Metadateneditors,</li>
              <li>Zugangsmanagement,</li>
              <li>Erstellung und Verwendung von Vorlagen, Collections, Gruppen und Objektlisten.</li>
            </ul>

            <h3>12.4. Umgang mit Daten</h3>
            <p>Auch wenn die Sandbox keine öffentliche Plattform ist, gilt: Es dürfen nur Daten hochgeladen werden, an denen Sie die entsprechenden Rechte besitzen. Alternativ wird empfohlen, Dummy- oder Testdateien zu verwenden.</p>
            <p>Die Sandbox wird regelmäßig neu aufgesetzt. Alle Inhalte können jederzeit und ohne Vorankündigung gelöscht werden. Ein dauerhafter Verbleib von Daten in der Sandbox ist somit nicht garantiert.</p>
        </section>

        <p-help-chapter-nav pager />
      </v-col>
    </v-row>
  </div>
</template>

<script>
import helpChapter from './helpChapter'
import PHelpChapterNav from './PHelpChapterNav.vue'

export default {
  name: 'p-help-deu',
  mixins: [helpChapter],
  components: {
    PHelpChapterNav
  }
}
</script>

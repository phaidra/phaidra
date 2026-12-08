<template>
  <div>
    <h2>PHAIDRA User Guide</h2>
    <p>v01_1, September 2026</p>

    <h3>Publication Information</h3>
    <p><strong>Author</strong><br />Victoria Eisenheld<br />Team Research Data Management, Research and Publication Services, University Library, University of Vienna</p>
    <p><strong>Editorial and Technical Support, and English Translation</strong><br />Asmus Böhm<br />Team Research Data Management, Research and Publication Services, University Library, University of Vienna</p>
    <p><strong>Expert Review and Feedback</strong><br />IT-Support for Research, Vienna University Computer Center, University of Vienna<br />Center for Teaching and Learning, Teaching Affairs and Student Services, University of Vienna<br />Research and Publication Services, University Library, University of Vienna</p>
    <p><strong>Publisher</strong><br />University of Vienna<br />University Library<br />Research and Publication Services</p>
    <p><strong>Title</strong><br />PHAIDRA User Guide</p>
    <p><strong>Version</strong><br />Version 1.1 – September 2026</p>
    <p><strong>License</strong><br />This work is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0) <a href="https://creativecommons.org/licenses/by/4.0/">https://creativecommons.org/licenses/by/4.0/</a>.</p>


    <h3>About This Guide</h3>
    <p>This user guide provides a comprehensive introduction to using PHAIDRA, an institutional repository for research data and digital collections.</p>
    <p>It is intended for anyone who wishes to use PHAIDRA to store, describe, organise, and make digital objects available.</p>
    <p>It covers the key PHAIDRA functions, such as searching, uploading, creating metadata, managing access permissions, creating collections and object lists, and using other tools for managing digital content. The guide is designed to serve as both a step-by-step tutorial for new users and a reference work for more experienced users.</p>
    <p>The chapters can be used independently of one another. Depending on your specific needs, therefore, it is not necessary to read the entire guide from start to finish.</p>
    <p>Individual functions or user interfaces may differ between PHAIDRA instances.</p>

    <h4>Version history</h4>
    <div>
      <v-table density="compact">
        <thead>
          <tr><th>Version</th><th>Date</th><th>Changes</th></tr>
        </thead>
        <tbody>
          <tr><td>1.1</td><td>September 2026</td><td>Additions on logical operators and wildcards in Chapter 4.1 „Search in PHAIDRA“</td></tr>
          <tr><td>1.0</td><td>Juni 2026</td><td>First edition of the PHAIDRA User Guide.</td></tr>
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
        <h2 id="s1">1. About PHAIDRA</h2>

            <h3>1.1. What is PHAIDRA?</h3>
            <p>PHAIDRA (Permanent Hosting, Archiving and Indexing of Digital Resources and Assets) is an institutional repository for research data and digital collections. It serves to securely store digital content, make it findable and archive it for the long term.</p>
            <p><strong>Key features of the repository</strong></p>
            <ul>
              <li>long-term archiving of digital objects,</li>
              <li>persistent identifiers (Handle, optional DOI) to ensure long-term findability and citability,</li>
              <li>open and closed publication options for primary data,</li>
              <li>support for a wide range of file types and data models,</li>
              <li>metadata-based description using controlled vocabularies,</li>
              <li>support for open licensing.</li>
            </ul>
            <p>PHAIDRA is based on the open-source software Fedora.</p>

            <h3>1.2. What is PHAIDRA used for?</h3>
            <p>With PHAIDRA, users can organise, archive, reference, make citable, publish and share (publicly or with restricted access) digital objects.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Publication and archiving of research output across all disciplines,</li>
              <li>Publication and archiving of digitised collections or cultural heritage objects,</li>
              <li>Sharing of teaching and learning materials,</li>
              <li>Archiving of media objects (photos, videos, audio) and websites.</li>
            </ul>
            <p>Important: PHAIDRA is not suitable for archiving sensitive or confidential data.</p>

            <h3>1.3. Which data can be stored in PHAIDRA – and which cannot?</h3>
            <p><strong>Suitable for PHAIDRA</strong></p>
            <ul>
              <li>data relevant to research, teaching or administration;</li>
              <li>data within the scope of (research) projects;</li>
              <li>data intended to be made publicly available or accessible within specific groups;</li>
              <li>data for which long-term storage and availability is useful or necessary;</li>
              <li>digital or digitised objects that are to be citable (e.g. via Handle or DOI).</li>
            </ul>
            <p><strong>Not suitable for PHAIDRA</strong></p>
            <ul>
              <li>sensitive personal data;</li>
              <li>confidential data (subject to contractual, ethical or legal restrictions);</li>
              <li>internal or security-sensitive documents;</li>
              <li>data that is still undergoing intensive processing (cleaning, updating, supplementing, expanding, etc.);</li>
              <li>data that is not intended for long-term archiving.</li>
            </ul>
            <p>Note: in case of doubt, please contact the support of your repository.</p>

            <h3>1.4. Who can use PHAIDRA and under what conditions?</h3>
            <p><strong>Target group</strong></p>
            <p>Who can use PHAIDRA, and under what conditions (e.g. costs or storage limits), is decided by the institution operating the repository. An active account is required to upload data (see Chapter 2: Login and Home Page).</p>
            <p><strong>Ownership</strong></p>
            <p>Every digital object uploaded to PHAIDRA has an owner. The owner is responsible for keeping metadata accurate and up-to-date, for choosing the correct license, and for granting and maintaining access permissions.</p>
            <p><strong>Expiry of the account and transfer of ownership</strong></p>
            <p>If the individual account of an owner of objects in PHAIDRA expires (e.g. upon leaving the institution), the associated objects remain available in PHAIDRA. However, they can no longer be managed using the expired account – this applies to editing metadata and access permissions, as well as file versioning. If the objects are to be maintained or updated in future, there are two recommended procedures:</p>
            <ul>
              <li>Using a service account for uploads (see Chapter 2 Login and Home Page → 2.1.) or</li>
              <li>Transferring ownership to another user with a valid account.</li>
            </ul>
            <p>A request to transfer ownership must be submitted to the support of your repository.</p>
            <p>Important: Please contact Support to arrange the transfer of ownership before leaving the institution, whilst your account is still active, so that the transfer can be organised in good time.</p>
            <p><strong>Replacing/versioning files</strong></p>
            <p>Files stored in PHAIDRA cannot be replaced or overwritten by the owners themselves. To publish a new version of an object, users can upload a new file as a separate object and link it to the previous object (see Chapter 8 Editing objects retrospectively → 8.3.). In exceptional cases (e.g. if a file is corrupted), a request to replace the file can be made to the support of your repository.</p>
            <p><strong>Deleting files</strong></p>
            <p>Generally, objects uploaded to PHAIDRA cannot be deleted. The reason is that each object is assigned a persistent identifier, which must not lead to a broken link. In justified exceptional cases (e.g. legal issues, sensitive content), a deletion request can be submitted to the support of your repository.</p>
            <p>Further information can be found in the policy and terms of use of your repository.</p>

            <h3>1.5. What does PHAIDRA offer compared to other systems?</h3>
            <p>Information on other repositories and RDM services, on how long data is kept available and on where it is stored can be found in the policy and terms of use of your repository.</p>

            <h3>1.6. Where can I get help with PHAIDRA?</h3>
            <p>If you have any questions about PHAIDRA that are not answered in this User Guide, or if you encounter any technical or organisational issues, please contact the support of your repository.</p>

            <!-- 2 -->

        </section>

        <section v-show="isChapter('s2')">
        <h2 id="s2">2. Login and Home Page</h2>

            <h3>2.1. Registration and accounts</h3>
            <p>PHAIDRA is accessed via the web interface.</p>
            <p>You only need to log in to PHAIDRA if you wish to upload files, organise digital objects (e.g. create collections), adjust access permissions for objects or edit metadata. No login is required if you are simply searching for, viewing or downloading publicly accessible objects.</p>
            <p>To log in to PHAIDRA, click on the ‘Login’ tab in the navigation bar.</p>
            <p><strong>Login types</strong></p>
            <p>Which types of access are available depends on the repository. Typically these are:</p>
            <ul>
              <li><strong>Individual account</strong><br />This allows objects to be managed on a personal basis.</li>
              <li><strong>Service account</strong><br />Recommended for teams, working groups and projects. This allows several people to use the same account, and all team members can upload new file versions, manage access permissions, edit metadata, maintain collections, etc. Objects can still be managed even if individual members leave the institution and their accounts expire. Project data or digital collections thus remain managed and editable in the long term, and responsibilities can be shared within the team.</li>
            </ul>

            <h3>2.2. Logging out</h3>
            <p>To log out of PHAIDRA, click on the Logout tab in the navigation bar.</p>
            <p>Note: To ensure you are fully logged out, it is recommended that you also close the browser window afterwards, particularly when using shared or public computers.</p>

            <h3>2.3. Home page before logging in</h3>
            <p>The PHAIDRA homepage varies slightly depending on whether you are logged in or not. Without logging in, PHAIDRA primarily serves as a search system. The homepage then contains the following sections:</p>
            <ul>
              <li><strong>Search bar (central)</strong><br />For direct search of digital objects and the use of various search filters.</li>
              <li><strong>Navigation bar (above the search bar)</strong><br />Contains the tabs Search, Help, Login.</li>
              <li><strong>Featured Collections (below the search bar)</strong><br />Presents selected collections (collections of digital objects). Users can open the collections directly, browse through them and view the objects they contain.</li>
              <li><strong>Contact and Info section (right)</strong><br />Displays contact details and links to further information about the repository.</li>
            </ul>

            <h3>2.4. Home page after successful login</h3>
            <p>After successfully logging in, users have access to additional tabs in the navigation bar:</p>
            <p><strong>Upload</strong><br />Create and upload a new object (for further information, see Chapter 6: Creating Objects)</p>
            <p><strong>My objects</strong><br />Access to objects you have uploaded yourself (for further information, see Chapter 8: Editing objects retrospectively)</p>
            <p><strong>Object lists</strong><br />Access to search lists you have created yourself (for further information, see Chapter 10: Object Lists)</p>
            <p><strong>Groups</strong><br />Access to user groups you have created (for further information, see Chapter 11: Groups)</p>
            <p><strong>Templates</strong><br />Access to self-created metadata templates (for further information, see Chapter 6 Creating objects → 6.3.)</p>

            <!-- 3 -->

        </section>

        <section v-show="isChapter('s3')">
        <h2 id="s3">3. Object types in PHAIDRA</h2>
            <p>Various types of digital objects can be stored and published in PHAIDRA. The object type determines how files or content are structured, displayed and managed within the repository.</p>
            <p>PHAIDRA distinguishes between five main object types:</p>
            <ul>
              <li>Single object – a file,</li>
              <li>Archive folder – a package of several files,</li>
              <li>Collection – a structured group of digital objects,</li>
              <li>Container – a context-bound unit comprising several digital objects,</li>
              <li>Resource – an external link as a digital object.</li>
            </ul>
            <p>These types are described in detail below.</p>

            <h3>3.1. Single object</h3>
            <p>A single object consists of exactly one file, which is described with metadata and assigned a persistent identifier (handle and, optionally, a DOI). This can be a text, image, audio or video file, or any other file that is provided stand-alone.</p>
            <p><strong>When is a single object appropriate?</strong></p>
            <ul>
              <li>The file is a self-contained work.</li>
              <li>No other files are inseparably linked to it.</li>
              <li>A single preview (via text, image, audio or video viewer) is sufficient.</li>
              <li>The object should be uniquely citable (one identifier per file).</li>
            </ul>
            <p><strong>Organising related digital objects</strong></p>
            <p>If several individual objects are thematically related, they can be organised into collections, e.g.:</p>
            <ul>
              <li>Presentation slides or video recordings of a conference,</li>
              <li>various results of a research project,</li>
              <li>several digitised items from a set,</li>
              <li>thematically related teaching materials.</li>
            </ul>
            <p>Collections provide structure to individual objects without altering their identity (see Chapter 3 Object Types in PHAIDRA → 3.3.).</p>
            <p>Instructions on creating individual digital objects can be found in Chapter 6 Creating Objects → 6.2. Information on file formats can be found in Chapter 6 Creating Objects → 6.1.2. and 6.2.1.1.</p>

            <h3>3.2. Archive folder</h3>
            <p>An archive folder contains several files in a single package. Typical formats: ZIP, TAR, TGZ, 7Z.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Research data folders (measurement data + scripts + documentation);</li>
              <li>Project directories with subfolders;</li>
              <li>Complex datasets that have to be used in combination;</li>
              <li>Files that are not intended to be displayed individually (e.g. raw data from a 3D model);</li>
              <li>Software packages, simulation results and technical data packages.</li>
            </ul>
            <p><strong>Properties of archive folders</strong></p>
            <ul>
              <li>A single PHAIDRA object is created; the archive folder is uploaded in its entirety.</li>
              <li>The archive folder is assigned a persistent identifier; the files it contains are not.</li>
              <li>License and access rights apply to the entire archive folder.</li>
              <li>The internal folder structure is fully preserved.</li>
              <li>No previews of the contained files are available in PHAIDRA.</li>
              <li>Interested users must download the entire archive folder and unzip it locally.</li>
            </ul>
            <p>Instructions on how to upload archive folders to PHAIDRA can be found in Chapter 6 Creating Objects → 6.2.</p>

            <h3>3.3. Collection</h3>
            <p>A collection is a structural object that groups together any PHAIDRA objects (known as members): individual objects, archive folders, containers and other collections. Collections do not contain files – they function as a container for digital objects that contain files.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Grouping outputs from a research project,</li>
              <li>Compilation of teaching and learning materials,</li>
              <li>Thematic digital sets,</li>
              <li>Presentation of heterogeneous materials within a shared context.</li>
            </ul>
            <p><strong>Characteristics of collections</strong></p>
            <ul>
              <li>Do not contain files, only metadata and links.</li>
              <li>Can include any PHAIDRA objects.</li>
              <li>Have their own metadata and persistent identifiers.</li>
              <li>Display the contained objects in a member list.</li>
              <li>Objects remain completely independent (individual metadata, identifiers, access &amp; license details).</li>
              <li>The owner of the collection does not have to be the owner of the contained objects.</li>
            </ul>
            <p>You can find instructions on working with collections in Chapter 9: Collections.</p>

            <h3>3.4. Container</h3>
            <p>A container consists of several digital objects (known as members) which together form a contextual unit. The objects contained within are technically independent PHAIDRA objects, but are only displayed in PHAIDRA within the context of the container.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Multi-page documents, digitised as individual image objects;</li>
              <li>Multiple photographs of an object (front, back, details, etc.);</li>
              <li>Theses with supplementary material (PDF + images + datasets).</li>
            </ul>
            <p><strong>Properties of containers</strong></p>
            <ul>
              <li>Contain metadata and links to digital objects.</li>
              <li>The objects contained in the containers have their own identifiers and metadata.</li>
              <li>The members of the containers are not displayed in the search results.</li>
              <li>Only the container is treated as a disseminated object.</li>
              <li>The container’s metadata is overarching; the members should not be considered in isolation.</li>
              <li>Purpose: to present content as a single unit.</li>
            </ul>
            <p>Containers cannot be uploaded via the user interface. They require special templates or technical workflows and assistance from the support of your repository.</p>

            <h3>3.5. Book</h3>
            <p>A book object is a complex digital object for displaying multi-page works. The contents of a book object are organised page by page and are displayed via a special book viewer that allows users to scroll through the pages.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Digitised historical books or manuscripts;</li>
              <li>Multi-page archival sources;</li>
              <li>Other extensive works from library or collection contexts.</li>
            </ul>
            <p><strong>Properties of book objects</strong></p>
            <ul>
              <li>Are assigned to their own persistent identifier (PID); in addition, a separate PID is assigned to each individual page.</li>
              <li>The entire book is displayed as an object in the search results. Individual pages can be accessed directly via their PID.</li>
              <li>The display is provided by the Book Viewer, which offers functions such as page turning or the display of double pages.</li>
              <li>The detailed view also displays a link to the IIIF manifest. This describes the structure and order of the pages of a digital object and allows to display the content in IIIF-compatible external viewers or applications.</li>
              <li>If OCR data in ALTO format is also available, a full-text search within the book is possible. Matches are highlighted in the viewer. In this case, the book’s contents can also be found via PHAIDRA’s full-text search. However, due to the size of the data, searching may be technically limited.</li>
            </ul>
            <p>Books cannot be uploaded via the user interface. They require special technical workflows and assistance from the support of your repository.</p>

            <h3>3.6. Resource</h3>
            <p>A resource object does not contain a file, but provides an external link. It allows external content to be treated as PHAIDRA objects, including metadata and persistent identifiers.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Provide a link to research data on external servers;</li>
              <li>Software repositories or documentation;</li>
              <li>Content that cannot be uploaded for legal reasons but should be citable.</li>
            </ul>
            <p><strong>Properties of resource objects</strong></p>
            <ul>
              <li>Contain only URLs as digital content.</li>
              <li>Contain metadata and persistent identifiers (Handle, optional DOI).</li>
              <li>Suitable for content that is external, stable and available in the long term.</li>
              <li>Particularly suitable for content hosted on your own infrastructure (media servers, IIIF, institutional repositories).</li>
            </ul>
            <p>Resource objects cannot be uploaded via the user interface. They require special technical workflows and assistance from the support of your repository.</p>

            <h3>3.7. Comparison: Collection – Container – Book – Resource</h3>
            <div>
              <v-table density="compact">
                <thead>
                  <tr><th>Feature</th><th>Collection</th><th>Container</th><th>Book</th><th>Resource</th></tr>
                </thead>
                <tbody>
                  <tr><td>File contents</td><td>none (members have files)</td><td>none (members have files)</td><td>pages contain files; optionally, a complete PDF of the book</td><td>none</td></tr>
                  <tr><td>Contains</td><td>links to objects</td><td>links to objects</td><td>structured pages of a work</td><td>external link (URL)</td></tr>
                  <tr><td>Members visible in search results?</td><td>yes</td><td>no</td><td>no (only the book is visible)</td><td>–</td></tr>
                  <tr><td>Can members be used independently?</td><td>yes</td><td>limited / not intended</td><td>limited (pages accessible via PID)</td><td>–</td></tr>
                  <tr><td>Upload via user interface?</td><td>yes</td><td>no</td><td>no</td><td>no</td></tr>
                  <tr><td>Typical use</td><td>grouping</td><td>single work</td><td>multi-page works</td><td>integration of external content</td></tr>
                  <tr><td>Example</td><td>collection of project results</td><td>front and back of a coin</td><td>digitised historical book</td><td>external dataset</td></tr>
                </tbody>
              </v-table>
            </div>

            <!-- 4 -->

        </section>

        <section v-show="isChapter('s4')">
        <h2 id="s4">4. Search, Find and Object View</h2>

            <h3>4.1. Search in PHAIDRA</h3>
            <p>Searching in PHAIDRA is central to the findability of digital objects. It can be used without logging in.</p>
            <p><strong>Full-text search (currently under development)</strong></p>
            <p>PHAIDRA has recently introduced a full-text search for PDF files. This feature is currently in the testing and development phase and is therefore only available with some limitations.</p>
            <p>Currently, the following applies:</p>
            <ul>
              <li>Full-text search only covers the text content of PDF files.</li>
              <li>Only PDFs uploaded after the full-text search was introduced are included.</li>
              <li>For older items and other file formats (e.g. Word documents, images, audio or video files), full-text search is not available.</li>
            </ul>
            <p>To activate the full-text search, select the ‘Full-text Search’ button below the search bar. If this option is not activated, the search is performed using metadata only.</p>
            <p><strong>Metadata Search</strong></p>
            <p>Regardless of the full-text search, searching in PHAIDRA is primarily based on indexed metadata fields. Therefore, a meaningful and careful metadata description remains crucial for the discoverability of digital objects. In other words, by carefully editing the metadata fields, you significantly increase the visibility—and thus the value—of your uploads.</p>
            <p>PHAIDRA does not offer an advanced search form. Searches are conducted via a central search bar on the home page and under the “Search” tab. You can enter one or more search terms and use various search operators.</p>
            <p>When entering multiple search terms, the AND operator is used by default. This means that only results containing all entered terms will be found. Case sensitivity and the order of the search terms do not affect the search.</p>
            <p>The following operators and wildcards can be used:</p>
            <ul>
              <li><strong>AND – multiple terms must be present</strong><br />The AND operator links two or more search terms. It is the default operator and therefore does not need to be explicitly entered. Example: “Vienna University” is equivalent to a search for “Vienna AND University” and returns results in which both terms appear.</li>
              <li><strong>OR – at least one of the terms must appear</strong><br />OR can be used to combine alternative search terms. Example: “climate change OR climate shift” returns results that contain “climate change,” “climate shift,” or both terms.</li>
              <li><strong>NOT – Exclude terms</strong><br />Using NOT excludes results that contain a specific term. Example: Danube NOT Vienna returns results that contain “Danube” but not “Vienna.”</li>
              <li><strong>"…" – Search for a phrase</strong><br />Multiple words can be enclosed in quotation marks to search for a specific phrase. Example: "University of Vienna" searches for results in which the words appear as a phrase.</li>
              <li><strong>* – Replace any number of characters</strong><br />The asterisk * can be used as a wildcard for any number of characters. It can appear at the beginning, at the end, or within a search term. Examples: Forsch* finds terms that begin with “Forsch,” such as “Forschung” or “Forschungsdaten.” *daten finds terms ending in “daten,” such as “research data” or “measurement data.” Klima* finds, for example, “climate,” “climate change,” or “climate research.” *university* finds terms containing “university.” This allows you to search for different word forms, compounds, or word components.</li>
              <li><strong>? – replace at most one character</strong><br />The question mark ? can be used at the beginning, end, or within a search term as a wildcard for at most one character. Examples: W?en can, for example, find “Vienna.” Dat? can, for example, find “Data” or “Date.” ?and can, for example, find “Land” or “Rand.”</li>
              <li><strong>Combining Operators</strong><br />Search operators, wildcards, and phrases can be combined to narrow down or expand a search. Parentheses can be used to group multiple search criteria. Example: ("Universität Wien" OR "University of Vienna") AND Forschungsdaten returns results for the term “Forschungsdaten” that also contain either the phrase “Universität Wien” or “University of Vienna.”</li>
            </ul>

            <h3>4.2. Sorting and exporting search results</h3>
            <p>To the right of the search bar, you can set the sort order for the results:</p>
            <ul>
              <li>A–Z,</li>
              <li>Z–A,</li>
              <li>1–9 (upload date ascending),</li>
              <li>9–1 (upload date descending).</li>
            </ul>
            <p>Two further functions are available:</p>
            <ul>
              <li>Create a link to the search,</li>
              <li>Download search results in CSV file format.</li>
            </ul>

            <h3>4.3. Filter options</h3>
            <p>Various filters are available next to the search bar to further narrow down search results.</p>
            <p><strong>Access</strong></p>
            <ul>
              <li>open (publicly accessible),</li>
              <li>restricted (files are restricted; metadata is still visible).</li>
            </ul>
            <p><strong>Type</strong></p>
            <p>Note: Many categories are content-based classifications, not technical object types. Technical object types are described in Chapter 3, Object Types in PHAIDRA. Examples: A map is technically usually an image. An OER or a learning object can be any file type. Container, Resource and Collection are technical object types.</p>
            <p><strong>Size</strong></p>
            <p>File size filter:</p>
            <ul>
              <li>&lt; 10 MB,</li>
              <li>10–50 MB,</li>
              <li>50–100 MB,</li>
              <li>100–200 MB,</li>
              <li>200–500 MB,</li>
              <li>500 MB–1 GB,</li>
              <li>&gt; 1 GB.</li>
            </ul>
            <p><strong>Accessibility</strong></p>
            <p>PHAIDRA supports targeted searches for accessible digital objects using specific accessibility metadata. The Schema.org Accessibility Properties for Findability Vocabulary was used as the basis for this and adapted for the use of digital content in the repository. The following filter options are available in the search:</p>
            <ul>
              <li><strong>Accessibility Control</strong><br />Specifies how an object can be operated or controlled (e.g. keyboard, mouse, touch).</li>
              <li><strong>Accessibility Hazard</strong><br />Describes potential barriers or risks, e.g. flickering content, high contrast or auditory stimuli.</li>
              <li><strong>Accessibility Feature</strong><br />Identifies existing supporting features, e.g. subtitles, structured text, alternative text or transcripts.</li>
            </ul>
            <p>Important: The accessibility filters are based exclusively on the metadata entered by the uploaders. They do not constitute an automatic or legal assessment of an item’s actual accessibility but are intended to improve the findability of content described in this way.</p>
            <p><strong>License</strong></p>
            <p>Filter by license:</p>
            <ul>
              <li>All rights reserved,</li>
              <li>GPLv3,</li>
              <li>CC BY,</li>
              <li>CC BY-SA,</li>
              <li>CC BY-NC,</li>
              <li>CC BY-ND,</li>
              <li>CC BY-NC-SA,</li>
              <li>CC BY-NC-ND.</li>
            </ul>
            <p><strong>Date</strong></p>
            <p>Upload date (days, months, years).</p>
            <p><strong>Authors</strong></p>
            <p>Filter by individuals/institutions listed as authors of the digital object. The search bars can be used to filter by the names of individuals or institutions, as well as by account names.</p>
            <p><strong>Roles</strong></p>
            <p>Filter by all assigned roles in relation to the digital object (e.g. photographer, editor, uploader). The search bars can be used to filter by the names of people or institutions as well as by account names.</p>

            <h3>4.4. Display of search results</h3>
            <p>After submitting a search query, PHAIDRA displays the results in a summary list. The display is identical for all users (regardless of login status). For each result, PHAIDRA shows:</p>
            <ul>
              <li>Thumbnail (if supported and not restricted),</li>
              <li>Title,</li>
              <li>Upload date,</li>
              <li>Object type (icon),</li>
              <li>Role,</li>
              <li>Short description,</li>
              <li>PHAIDRA URL,</li>
              <li>License / legal information,</li>
              <li>Note regarding access restrictions, if applicable.</li>
            </ul>
            <p>Clicking on a search result opens the detailed view of the digital object (see Chapter 4 Searching, Finding and Object View → 4.5.).</p>

            <h3>4.5. Detailed view of a digital object</h3>

            <h4>4.5.1. Single object</h4>
            <p>The detailed view of a single digital object consists of three areas:</p>
            <ul>
              <li>Preview/viewer area (top left),</li>
              <li>Information and function area (right),</li>
              <li>Metadata area (left/bottom).</li>
            </ul>
            <p>The exact display depends on the object type and access rights. The detailed view opens as soon as the preview of a search result is clicked.</p>
            <p><strong>Preview/Viewer area (left/top)</strong></p>
            <p>The central area displays the file – provided the file format is supported by PHAIDRA and the object is publicly accessible. The display can also be opened in a separate window in full-screen mode. It includes typical viewer functions (zoom, scroll, table of contents, play, pause, volume, progress bar, etc.). For files in unsupported formats, only an icon appears. (Further information on supported file formats can be found in Chapter 6 Creating Objects → 6.1.2. and 6.2.1.1.).</p>
            <p><strong>Information and function area (right)</strong></p>
            <p>On the right-hand side, technical and administrative information as well as functions are displayed in several boxes, one below the other. This area is always visible – regardless of whether the file itself is accessible or not.</p>
            <p><strong>Cite as</strong><br />Contains PHAIDRA URL, and, if available, handle.</p>
            <p><strong>Other links and identifiers (if available)</strong><br />DOI or URI (if available). If a DOI has been assigned, the Cite button also is shown. This allows citations to be generated in various styles (e.g. APA, MLA, Chicago). Further information on DOIs can be found in Chapter 5 Persistent Identifiers in PHAIDRA → 5.2.</p>
            <p><strong>Content</strong><br />Download button. For images, downloads are available in various sizes.</p>
            <p><strong>Rights</strong><br />License chosen by the uploader.</p>
            <p><strong>Details</strong><br />Contains technical and administrative details:</p>
            <ul>
              <li><strong>Uploader</strong><br />Clickable display of the account name → opens an email window.</li>
              <li><strong>Resource type</strong><br />Technical; e.g. text (PDF), image, video.</li>
              <li><strong>Format</strong><br />File extension or MIME type; e.g. application/pdf, image/tiff, video/mp4.</li>
              <li><strong>Created</strong><br />Date and time of upload.</li>
            </ul>
            <p><strong>Usage statistics</strong><br />Display of views (visits to the detail page) and downloads. However, the figures are only approximate guidelines. Automatic accesses (e.g. by bots) may be included.</p>
            <p><strong>This object is in collection (if applicable)</strong><br />Display of any associated collections. The collection name is clickable → leads directly to the collection’s detailed view.</p>
            <p><strong>Versions (if available)</strong><br />Display of earlier or later versions of the object. The version titles are clickable → leading directly to the version’s detailed view.</p>
            <p><strong>Metadata</strong><br />Contains links to the metadata in JSON-LD / XML and IIIF-MANIFEST formats (for images).</p>
            <p><strong>Export formats</strong><br />PHAIDRA supports several exportable metadata formats, including Dublin Core, DataCite, LOM (Learning Object Metadata), EDM (European Data Model), and OpenAIRE. The links lead to the complete display of the metadata in the respective formats (for further information, see Chapter 6 Creating Objects → 6.2.1.).</p>
            <p><strong>Metadata area (left/bottom)</strong></p>
            <p>Below the viewer area is the metadata area, where all information entered in the metadata editor is displayed. This area is always visible – regardless of whether the file itself is accessible or not. The metadata is displayed in a structured and reader-friendly manner, following the same logic as that used by uploaders when entering it in the metadata editor. Typically, this area includes:</p>
            <ul>
              <li>Object type (content classification, not to be confused with the technical format, e.g. photograph, interview, dataset, learning object);</li>
              <li>Title;</li>
              <li>Subtitle (if available);</li>
              <li>Description;</li>
              <li>Keywords (displayed as tags);</li>
              <li>Roles (individuals and/or institutions, e.g. author, photographer, data provider);</li>
              <li>Keyword (ÖFOS 2012) (scientific classification);</li>
              <li>Organisational unit (institutional affiliation; own institution or external institutions);</li>
              <li>License.</li>
            </ul>
            <p>If the uploaders have used additional metadata fields, these also appear in this section (e.g. time period, project, bibliographic metadata, accessibility).</p>

            <h4>4.5.2. Collection</h4>
            <p>The detailed view of a collection is essentially similar to that of an individual object but has some important differences.</p>
            <p><strong>Preview/Viewer area (not available)</strong></p>
            <p>As collections do not contain files, there is no preview or viewer area.</p>
            <p><strong>Information and function area (right)</strong></p>
            <p>The right-hand area largely corresponds to that of a single object (e.g. citable links, technical details, export formats) but also includes the ‘Content’ box. This shows the number of members of the collection (digital objects or sub-collections). A list of all members can be accessed via the ‘Show members’ button.</p>
            <p><strong>Metadata area (left/bottom)</strong></p>
            <p>The metadata area displays all mandatory fields relevant to collections as well as all optionally filled-in fields.</p>
            <p><strong>Members area (below the metadata area)</strong></p>
            <p>All member objects assigned to the collection are displayed here (including title, preview image where applicable, object type icon, short description, object ID, and, where applicable, a note regarding access restrictions).</p>
            <p>The members appear in the reverse order in which they were assigned to the collection. This display order can be changed at a later stage (see Chapter 9 Collections → 9.2.3.).</p>
            <p>Each member of the list can be clicked directly to access the respective detailed view.</p>

            <!-- 5 -->

        </section>

        <section v-show="isChapter('s5')">
        <h2 id="s5">5. Persistent Identifiers in PHAIDRA</h2>
            <p>Persistent identifiers (PIDs) are permanent, stable identifiers for digital objects. They ensure that an object remains uniquely referenceable even if technical details such as servers, storage locations or URL structures change. In PHAIDRA, persistent identifiers play a central role in ensuring the long-term findability and citability of digital objects, thereby contributing significantly to their reusability in research, teaching and study.</p>

            <h3>5.1. Automatic PID assignment</h3>
            <p>Every object published in PHAIDRA receives several persistent identifiers:</p>
            <ul>
              <li>a PHAIDRA link (a user-friendly URL for direct access to the object) and</li>
              <li>a handle (a permanent, system-independent identifier),</li>
              <li>and, optionally, a DOI (Digital Object Identifier; see Chapter 5 → 5.2.).</li>
            </ul>
            <p>The PHAIDRA link and handle are assigned automatically during the upload process. These identifiers appear in the object’s detailed view in the ‘Cite as’ box, in the information and function area (on the right).</p>

            <h3>5.2. DOI assignment</h3>
            <p>DOIs are not assigned automatically in PHAIDRA. Whether and how a DOI can be requested is decided by the repository. If it is offered, a DOI can be requested separately, either before uploading (if the DOI is to be embedded in the object itself) or after uploading (for objects already archived in PHAIDRA).</p>
            <p><strong>Assigning a DOI before uploading</strong></p>
            <p>To request a DOI for a digital object before it is uploaded to PHAIDRA, please proceed as follows:</p>
            <ol>
              <li>Request the DOI via the DOI service of your repository.</li>
              <li>Insert the DOI into the digital object (e.g. a PDF document).</li>
              <li>Upload the digital object to PHAIDRA (see Chapter 6 Creating objects → 6.2.) and enter the DOI in the relevant metadata field (see Chapter 8 → 8.1.).</li>
            </ol>
            <p><strong>DOI assignment after uploading</strong></p>
            <p>To request a DOI for a digital object that is already stored in PHAIDRA, you can either use the DOI service of your repository or use the ‘Request DOI’ function in the PHAIDRA user interface.</p>
            <p><strong>Option 1: Retrospective DOI assignment via the DOI service</strong></p>
            <ol>
              <li>Request the DOI via the DOI service of your repository.</li>
              <li>Enter the DOI into the corresponding metadata field for your digital object in PHAIDRA (see Chapter 8 → 8.1.) → The DOI will be displayed in the ‘Other links and identifiers’ box in the object’s detailed view and can be used for citations.</li>
            </ol>
            <p><strong>Option 2: Retrospective DOI assignment via the PHAIDRA user interface</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>Click on ‘Request DOI’ in the ‘Cite as’ box in the information and function area (on the right) → A window will open.</li>
              <li>Confirm the request by clicking on Request DOI.</li>
              <li>Once the DOI has been registered, enter the DOI into the corresponding metadata field for your digital object in PHAIDRA (see Chapter 8 → 8.1.) → The DOI is displayed in the ‘Other links and identifiers’ box in the object’s detailed view and can be used for citations.</li>
            </ol>

            <!-- 6 -->

        </section>

        <section v-show="isChapter('s6')">
        <h2 id="s6">6. Creating objects</h2>

            <h3>6.1. Overview: How does uploading to PHAIDRA work?</h3>
            <p>Creating a new object in PHAIDRA generally involves the same basic steps:</p>
            <ol>
              <li>Log in</li>
              <li>Upload button</li>
              <li>Create new object</li>
              <li>Choose object type</li>
              <li>Add file</li>
              <li>Enter metadata</li>
              <li>Assign license</li>
              <li>Restrict access (if applicable)</li>
              <li>Check preview</li>
              <li>Upload</li>
            </ol>
            <p>The steps ‘Add file’ and ‘Assign license’ are omitted when creating collections. Both take place at the member object level, not at the collection level (see Chapter 9 Collections).</p>
            <p>PHAIDRA does not save drafts during the upload. An object only exists in the repository once the upload is fully complete.</p>
            <p>Uploaded objects are not checked by Support prior to publication. As soon as an uploader has uploaded an object, it is published immediately in accordance with the selected access settings. The uploader is responsible for ensuring that the content complies with legal, ethical and institutional requirements. Further information can be found in the policy and terms of use of your repository.</p>

            <h4>6.1.1. Which upload options are available?</h4>
            <p>When you click on the Upload tab in the navigation bar, the following options are available:</p>
            <ul>
              <li><strong>Create new object</strong><br />For individual items, archive folders or collections.</li>
              <li><strong>Open Educational Resources (OER) upload</strong><br />Special metadata form for openly licensed teaching and learning materials (see Chapter 7 Open Educational Resources (OER) in PHAIDRA).</li>
              <li><strong>Open template</strong><br />Useful if recurring metadata is to be used (see Chapter 6 Creating objects → 6.3.).</li>
            </ul>

            <h4>6.1.2. Technical requirements</h4>
            <p>The following technical requirements apply when uploading files:</p>
            <p><strong>File size:</strong> For very large files, we recommend contacting the support of your repository before uploading.</p>
            <p><strong>Supported file formats:</strong> All file formats are accepted. A preview is only available for certain media types in specific file formats (see Chapter 6 Creating objects → 6.2.1.1.).</p>

            <h4>6.1.3. What happens after uploading?</h4>
            <p>Upon successful upload, the digital object automatically receives a PHAIDRA URL (object ID) and a handle, as well as a detailed view with a preview (if supported), metadata, download options (depending on the access rights set), and usage statistics.</p>
            <p>It should be emphasised once again that uploaded objects are not checked by Support prior to publication. As soon as an object has been uploaded, it is published immediately in accordance with the selected access settings. The uploader is responsible for ensuring that the uploaded content complies with legal, ethical and institutional requirements. Further information can be found in the policy and terms of use of your repository.</p>

            <h3>6.2. Create a new object</h3>
            <p>Digital objects (individual objects, archive folders or collections) are created via the user interface. To do this, users log in to PHAIDRA (see Chapter 2 Login and Home Page → 2.1.).</p>
            <p><strong>Workflow – First steps</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Click on the Upload tab in the navigation bar.</li>
              <li>Click on Create New Object.</li>
              <li>→ The metadata editor opens.</li>
            </ol>

            <h4>6.2.1. Metadata</h4>
            <p>In the Metadata tab of the metadata editor, PHAIDRA provides metadata fields for each object:</p>
            <ul>
              <li><strong>Mandatory fields</strong><br />All fields marked with an asterisk must be completed. The object cannot be saved without these fields.</li>
              <li><strong>Optional fields</strong><br />All other metadata fields are optional and can be added if additional information is relevant. The ‘+Add metadata field’ button allows to select from a list of around 100 available fields.</li>
            </ul>
            <p>Next to each metadata field, the language in which the information is entered has to be specified (e.g. deu or eng). By clicking on the three vertical dots to the right of the field, the corresponding field can be duplicated and thus used as often as required. This allows, for example, titles, descriptions or keywords to be entered in multiple languages. This is possible for all fields, except for the license field.</p>
            <p>The metadata recorded in PHAIDRA is not only used for display within the repository but can also be exported in standardised metadata formats. This supports the reuse, sharing and visibility of the objects in external systems and search services.</p>
            <p>PHAIDRA provides metadata in the following formats:</p>
            <ul>
              <li><strong>Dublin Core</strong><br />A widely used, general metadata standard.</li>
              <li><strong>DataCite</strong><br />Specifically for research data and citable objects.</li>
              <li><strong>LOM (Learning Object Metadata)</strong><br />For teaching and learning materials.</li>
              <li><strong>EDM (Europeana Data Model)</strong><br />For cultural and collection-related objects.</li>
              <li><strong>OpenAIRE</strong><br />For integration into research information systems and open science infrastructures.</li>
            </ul>
            <p>The exported metadata is based on the information entered in the metadata editor. The export formats can be accessed in the detailed view of an object in the information and function area (on the right) (see Chapter 4 Searching, Finding and Object View → 4.5.).</p>

            <h5>6.2.1.1. Mandatory fields</h5>
            <p><strong>Object type* (in the technical sense)</strong></p>
            <p>The first mandatory metadata field that must be specified is the object type (in the technical sense). This determines whether and how the object is displayed in the PHAIDRA viewer but has no effect on the actual storage of the file. The following object types are available:</p>
            <ul>
              <li><strong>Image</strong><br />For TIFF, JPG/JPEG, JPEG 2000, PNG, GIF and BMP files.</li>
              <li><strong>Audio</strong><br />For WAV, FLAC, MP3 and OGG files.</li>
              <li><strong>Video</strong><br />For AVI, MPEG, MKV, MP4 and QuickTime (MOV) files.</li>
              <li><strong>Text (PDF)</strong><br />For PDF files.</li>
              <li><strong>Other documents / data</strong><br />For archive folders (e.g. ZIP, TAR) and all other file formats.</li>
              <li><strong>Collection</strong><br />For creating a structural object that does not contain a file, but rather groups together several other PHAIDRA objects.</li>
            </ul>
            <p>The file formats listed here are recommended formats for PHAIDRA. They are particularly well suited for long-term archiving and furthermore allow for direct preview and use within the repository. If files are uploaded in formats other than those given above, PHAIDRA will still store them securely, but they will not be displayed directly in the viewer.</p>
            <p><strong>File to upload*</strong></p>
            <p>The file (a single file or an archive folder) is added here (not applicable for the ‘Collection’ object type).</p>
            <p><strong>Object type* (in terms of content)</strong></p>
            <p>PHAIDRA allows a single or multiple selections for the content-based classification of the object type (not applicable for the ‘Collection’ object type).</p>
            <p>Object type Image:<br />Available categories: artistic work, botanical specimen, learning object, map, photograph, physical sample, slide, wall chart, other.</p>
            <p>Object type Audio:<br />Available categories: artistic work, interview, learning object, lecture, musical composition, other.</p>
            <p>Object type Video:<br />Available categories: artistic work, interview, learning object, lecture, other.</p>
            <p>Object type Text (PDF):<br />Available categories: artistic work, bibliography, book, book part, conference object, conference presentation, data management plan, journal article, learning object, lecture, letter (correspondence), magazine, magazine article, musical notation, newspaper, preprint, project deliverable, report, research report, review, technical report, thesis, working paper, other.</p>
            <p>Object type Other documents / Data:<br />Available categories: all options from the other object types, plus 3D model, archival collection, dataset, herbaria, website.</p>
            <p><strong>Title*</strong></p>
            <p>Free text field for the object’s description.</p>
            <p><strong>Subtitle</strong></p>
            <p>Optional field for a more detailed description of the object.</p>
            <p><strong>Language of the object (only for object type Text (PDF))</strong></p>
            <p>Field for specifying the language of a text document.</p>
            <p><strong>Description*</strong></p>
            <p>Free-text field for a description of the object’s content. Depending on the material, various pieces of information can be entered here (e.g. abstract, summary, context, methodology, analysis, technical details, notes on reuse, target audience, etc.).</p>
            <p><strong>Keywords*</strong></p>
            <p>Free-text field for any number of keywords, which are displayed as tags. Each entry is confirmed by pressing Return; multi-word entries are also possible.</p>
            <p><strong>Role*</strong></p>
            <p>Field for specifying individuals and/or institutions related to the object or collection.</p>
            <p>Person roles:</p>
            <p>When adding a person, the first name and surname must be entered. The person’s ORCID iD may be added optionally. This creates a link from the object’s metadata in PHAIDRA to the person’s ORCID record; however, no data exchange takes place between ORCID and PHAIDRA.</p>
            <p>By clicking the three dots next to the input field, this can be expanded (or duplicated) and additional details can be added – biographical data, identifiers (ORCID, GND, VIAF, Wikidata ID, LCNAF, ISNI, URI), institutional affiliation.</p>
            <p>Institutional roles:</p>
            <p>Here, your own institution or another institution can be selected. In the case of your own institution, a specific organisational unit can be specified, via either the drop-down list or the hierarchical view. Other institutions can be searched for and selected using the Research Organisation Registry (ROR). If the relevant institution does not have an ROR-ID, select the ‘Other’ option and enter the name of the institution manually.</p>
            <p><strong>Keyword (ÖFOS)*</strong></p>
            <p>Classification field according to ÖFOS 2012 (Austrian Classification of Scientific Disciplines). Each object must be assigned at least one ÖFOS category. There are two selection modes:</p>
            <ul>
              <li><strong>Drop-down search</strong><br />Simply search for terms, e.g. archaeology, environmental engineering, musicology.</li>
              <li><strong>Hierarchical display</strong><br />Tree structure of academic disciplines, e.g. 5. SOCIAL SCIENCES → 508. Media and Communication Sciences → 5080. Media and Communication Sciences → 508003. Library Science.</li>
            </ul>
            <p><strong>Organisational unit*</strong></p>
            <p>Field for the institutional affiliation of the object. There are two main options:</p>
            <ul>
              <li><strong>Organisational unit of your own institution</strong><br />Selection via drop-down menu or hierarchical structure.</li>
              <li><strong>External institution</strong></li>
            </ul>
            <p>Note: Multiple entries are possible. An object can be assigned to both an organisational unit of your own institution and an external institution, if this applies.</p>
            <p><strong>License*</strong></p>
            <p>Field for the legal information specifying how the content may be used (not applicable for the ‘Collection’ object type).</p>
            <p>The following options are available:</p>
            <ul>
              <li><strong>Public Domain Mark</strong><br />There are no copyright restrictions. This means that others may reuse or distribute your data.</li>
              <li><strong>Creative Commons licenses</strong><br />These allow reuse under certain conditions, depending on the license chosen (e.g. CC BY allows the reuse and distribution of your data, but requires attribution).</li>
              <li><strong>MIT License</strong><br />It permits the reuse, modification and distribution of software, provided that the license and copyright notice are retained.</li>
              <li><strong>All rights reserved</strong><br />The copyright holder retains all rights and the data may not be reused or distributed without their express permission.</li>
            </ul>
            <p>Important: The license cannot be changed after upload, with one exception: a license can be changed from All rights reserved to an open license (e.g. CC BY). Conversely, a change from CC BY to All rights reserved is NOT possible. This means: all legal issues must be clarified before upload. Uploaders must ensure that they hold the rights to publish the content.</p>

            <h5>6.2.1.2. Additional fields</h5>
            <p>In addition to the mandatory fields, the metadata editor offers numerous optional metadata fields that can be added as required. This allows objects to be described in much greater detail.</p>
            <p>There are two ways to use additional metadata:</p>
            <ul>
              <li>free selection from all available fields via the ‘+ Add metadata field’ button,</li>
              <li>predefined thematic areas that offer grouped fields: Terminology services, Coverage, Project, Represented object, Bibliographic metadata, Accessibility.</li>
            </ul>
            <p>All areas are explained in detail below.</p>
            <p><strong>+ Add metadata field</strong></p>
            <p>Clicking this button opens the complete list of all approximately 70 metadata fields supported by PHAIDRA. Uploaders can select any field and load it into the metadata editor by clicking Add. Each field is accompanied by a brief description of its intended use.</p>
            <p><strong>Terminology services</strong></p>
            <p>This section utilises controlled vocabularies. Included fields are:</p>
            <ul>
              <li><strong>GND keyword</strong><br />Term from the Integrated Authority File (“Gemeinsame Normdatei” or GND).</li>
              <li><strong>Basic Classification</strong><br />Bibliographic science area classification.</li>
            </ul>
            <p><strong>Coverage</strong></p>
            <p>This section describes the temporal and spatial coverage of the content. Fields included are:</p>
            <ul>
              <li><strong>Temporal coverage</strong><br />Free-text field; entries in various formats are possible (e.g. 1900–1920 or 12th century).</li>
              <li><strong>Depicted/Represented place (Geonames)</strong><br />Exact location details via the Geonames service.</li>
            </ul>
            <p><strong>Project</strong></p>
            <p>This section is used to link an object to a research project. Fields included are:</p>
            <ul>
              <li>Title,</li>
              <li>Description,</li>
              <li>Date from – to (project duration),</li>
              <li>Acronym,</li>
              <li>Code / Identifier (e.g. FWF number, EU project number),</li>
              <li>Homepage,</li>
              <li>Type of identifier + Identifier,</li>
              <li>Funder name + Type of funder identifier + Funder identifier.</li>
            </ul>
            <p><strong>Represented object</strong></p>
            <p>This section is particularly relevant for digitised items, archival sources and collection objects. Fields included:</p>
            <ul>
              <li>Type of date (e.g. Date created, Date modified) + Date,</li>
              <li>Inscription,</li>
              <li>Call number,</li>
              <li>Accession number,</li>
              <li>Provenance,</li>
              <li>Production company,</li>
              <li>Production place,</li>
              <li>Physical location,</li>
              <li>Condition,</li>
              <li>Height (+ unit of measurement),</li>
              <li>Width (+ unit of measurement),</li>
              <li>Depth (+ unit of measurement),</li>
              <li>Diameter (+ unit of measurement),</li>
              <li>Material,</li>
              <li>Technique.</li>
            </ul>
            <p><strong>Bibliographic metadata</strong></p>
            <p>This section is important for text objects, articles, scans and anything else with a bibliographic structure. Persistent identifiers that have already been assigned (e.g. DOIs) can also be entered here in the metadata of the digital object. Fields included:</p>
            <ul>
              <li>Type of identifier (e.g. DOI, Handle, ISBN) + Identifier,</li>
              <li>Type of date (e.g. Date issued, Date created) + Date,</li>
              <li>Volume,</li>
              <li>Issue,</li>
              <li>From page,</li>
              <li>To page.</li>
            </ul>
            <p>Section Is in series:</p>
            <ul>
              <li>Title,</li>
              <li>Volume,</li>
              <li>Issue,</li>
              <li>Issued,</li>
              <li>ISSN,</li>
              <li>Type of identifier + Identifier.</li>
            </ul>
            <p>Section Is contained in:</p>
            <ul>
              <li>Title + Subtitle,</li>
              <li>Role (e.g. Editor) + First name + Last name,</li>
              <li>Page start + Page end,</li>
              <li>ISBN,</li>
              <li>Type of identifier + Identifier.</li>
            </ul>
            <p>Section Series:</p>
            <ul>
              <li>Title,</li>
              <li>Volume + Issue,</li>
              <li>Issued,</li>
              <li>ISSN,</li>
              <li>Type of identifier + Identifier.</li>
            </ul>
            <p>Section Publisher:</p>
            <ul>
              <li>Own institution / Publisher,</li>
              <li>Publisher,</li>
              <li>Place + Date.</li>
            </ul>
            <p>Section Publication:</p>
            <ul>
              <li>Own institution / ROR-ID / Publisher,</li>
              <li>Publisher,</li>
              <li>Place + Date.</li>
            </ul>
            <p>Note: To enter an existing DOI for your digital object, you can enter it in the Identifier field. The Identifier type is already set to DOI. The DOI is automatically displayed in the object’s detailed view under ‘Other links and identifiers’ after uploading. Information on DOI assignment can be found in Chapter 5: Persistent Identifiers in PHAIDRA.</p>
            <p><strong>Accessibility</strong></p>
            <p>These optional metadata fields can be used to describe how barrier-free a digital object is. The fields are based on the Schema.org Accessibility Properties for Findability Vocabulary, adapted for use in PHAIDRA. Fields included are:</p>
            <ul>
              <li><strong>Accessibility control</strong><br />Describes how the object can be operated (e.g. keyboard, mouse, touch).</li>
              <li><strong>Access mode</strong><br />Describes the primary mode of perception of the content (e.g. visual, auditory).</li>
              <li><strong>Accessibility hazard</strong><br />Indicates potential barriers or risks (e.g. flickering content, loud sounds).</li>
              <li><strong>Accessibility feature</strong><br />Identifies existing supporting features (e.g. subtitles, structured text, transcript).</li>
            </ul>
            <p>Filling in these fields is optional, but is particularly recommended for teaching materials and OER, as it improves the findability of barrier-free content via the search filters in PHAIDRA.</p>

            <h4>6.2.2. Access rights</h4>
            <p>The Access rights tab in the editor is used when access to an object is to be restricted. Access rights apply only to files, not to metadata.</p>
            <p>If nothing is changed here, the default setting remains: the object is currently accessible worldwide without restrictions. This means that the files (preview and download) are publicly accessible worldwide. The metadata always remains publicly visible, regardless of any restrictions.</p>
            <p>If an access restriction is set, it appears in the upper section under: The following entities have access to the object.</p>
            <p>Incorrect or no longer required entries can be removed here at any time by clicking on Remove right.</p>
            <p>If a restriction is to apply only for a limited period, an expiry date can be set: Edit expiration date. Once this date has been reached, access is automatically restored.</p>
            <p>PHAIDRA offers the following options for access management:</p>
            <ul>
              <li><strong>Restrict access rights to the owner of the object</strong><br />Only the person who uploads the object can view and download the file.</li>
              <li><strong>Restrict access rights to particular persons</strong><br />Specific individuals who are to be granted access can be selected and confirmed via the search bar.</li>
              <li><strong>Restrict access rights to particular account</strong><br />Here, usernames (individual accounts or service accounts) can be entered directly. For personal accounts, this has the same effect as the user search, but is a different entry point.</li>
              <li>
                <strong>Restrict access rights to particular eduPersonAffiliation values</strong><br />This option grants access to broad groups of people at the institution. eduPersonAffiliation is a technical attribute from identity and access management that describes the relationship between a user account and the institution. The following categories are used in PHAIDRA:
                <ul>
                  <li>member: all members of the institution</li>
                  <li>staff: staff members</li>
                  <li>student: students</li>
                  <li>faculty: teaching staff</li>
                </ul>
                A person may have multiple eduPersonAffiliations simultaneously. For example, anyone with the affiliation ‘student’, ‘staff’ or ‘faculty’ is automatically also a ‘member’.<br />
                Important: Guest accounts (e.g. external partners without formal affiliation to the institution) do not have an eduPersonAffiliation with the institution and therefore cannot be included via this option.
              </li>
              <li><strong>Restrict access rights to organisational units/subunits</strong><br />Here, access can be restricted to specific institutional organisational units (e.g. the entire university, individual institutes, faculties or departments). The selection is made via a drop-down menu or the hierarchical view.</li>
              <li><strong>Restrict access rights to particular groups</strong><br />If groups have been set up in PHAIDRA (e.g. for project teams), these can be selected. Access can then be granted to all members of the group. Further information can be found in Chapter 11 Groups.</li>
            </ul>

            <h4>6.2.3. Preview</h4>
            <p>The Preview tab of the editor displays a preview of the metadata entered. This step serves as a check before the object is finally created.</p>
            <p>What to check here: Have all mandatory fields been filled in correctly? Are the title, description and keywords correct? Are the roles (persons/institutions) complete? Has the correct organisational unit been entered? Is the selected license correct? If everything is correct: click Upload to create the object permanently.</p>
            <p>Only after this step, the object is stored in PHAIDRA, assigned a PHAIDRA URL and a handle, made visible to the public (or in accordance with access permissions), and displayed in the My Objects tab of the navigation bar.</p>

            <h4>6.2.4. DOI Import</h4>
            <p>The DOI Import function allows metadata to be imported into the PHAIDRA metadata editor using an existing DOI from DataCite and Crossref. This can be particularly helpful for objects that have already been published, to avoid duplicate entries, e.g. for author details, titles or keywords. The function is currently in the testing and further development phase.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>In the metadata editor, select the DOI Import tab.</li>
              <li>Enter the object’s existing DOI.</li>
              <li>Click on Import → Available metadata from DataCite or Crossref is displayed.</li>
              <li>Click on Load Form → The selected metadata is transferred to the PHAIDRA metadata editor.</li>
              <li>Check the metadata in the editor, add to or correct it if necessary.</li>
              <li>Add file, set access permissions (if necessary), check the preview and upload the object.</li>
            </ol>
            <p>Note: The imported metadata should always be checked carefully. Not all fields are transferred completely or correctly, and project-specific or institutional details usually need to be added manually.</p>

            <h3>6.3. Working with templates</h3>
            <p>Metadata templates are a great help when multiple objects with the same or very similar metadata are to be archived. The advantages of templates are:</p>
            <ul>
              <li><strong>Time saving</strong><br />Recurring metadata does not need to be re-entered every time.</li>
              <li><strong>Consistency</strong><br />All objects in a project or collection are given the same metadata structure and the same standardised details.</li>
              <li><strong>Error reduction</strong><br />Less repetition → fewer typing errors, less missing information.</li>
            </ul>

            <h4>6.3.1. Create a template</h4>
            <p>Templates are created directly in the metadata editor.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Click on the Upload tab in the navigation bar.</li>
              <li>Click on Create new object.<br />Important: DO NOT add a file! A template must not contain any files.</li>
              <li>Fill in the metadata: enter all fields that are to be the same for multiple objects (e.g. description, role, keyword (ÖFOS), organisational unit, license, project information). Fields that vary depending on the object (e.g. title, keywords) should be left blank.</li>
              <li>Scroll down and – instead of Upload – select Save as new template (bottom left).</li>
              <li>Assign a name to the template.</li>
              <li>Click Save.</li>
            </ol>
            <p>The template is now created and appears in the Templates tab in the navigation bar.</p>

            <h4>6.3.2. Opening and using a template</h4>
            <p>There are two ways to load a template into the metadata editor:</p>
            <p><strong>Option 1: Via the Templates tab</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Click on the Templates tab in the navigation bar.</li>
              <li>Select a template → Click on Load.</li>
            </ol>
            <p><strong>Option 2: Via the Upload tab</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Click on the Upload tab in the navigation bar.</li>
              <li>Click on Open Template → An overview of all your own templates appears.</li>
              <li>Select a template → Click on Load.</li>
            </ol>
            <p>The metadata editor then opens with all the template fields pre-filled.</p>
            <p>The standard upload process now takes place:</p>
            <ol>
              <li>Add file.</li>
              <li>Add metadata specific to this particular object.</li>
              <li>Assign access permissions (if necessary).</li>
              <li>Check the preview.</li>
              <li>Click Upload.</li>
            </ol>
            <p>The object is now stored in PHAIDRA, published in accordance with the access settings, and appears in the My Objects tab in the navigation bar.</p>

            <!-- 7 -->

        </section>

        <section v-show="isChapter('s7')">
        <h2 id="s7">7. Open Educational Resources (OER) in PHAIDRA</h2>
            <p>According to UNESCO, OER are “teaching, learning and research resources in any medium, digital or otherwise, that are in the public domain or have been published under an open license that allows free access, use, adaptation and redistribution by others with no or minimal restrictions.” (Paris Declaration on OER, 2012)</p>
            <p>PHAIDRA supports this approach through its own upload workflow for OER, which ensures that educational resources are openly licensed and correctly described.</p>

            <h3>7.1. Uploading OER to PHAIDRA</h3>
            <p>OER are also uploaded via the metadata editor, but the process differs from the standard upload in a number of key respects. Any steps and fields not described in detail below follow the standard upload procedure (see Chapter 6: Creating Objects).</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Login to PHAIDRA.</li>
              <li>Click on the Upload tab in the navigation bar.</li>
              <li>Click on Upload Open Educational Resources (OER) → The metadata editor opens.</li>
              <li>Select the Learning Object Type (see below).</li>
              <li>Add File to upload.</li>
              <li>Fill in the Metadata fields and (optionally) specify the target Audience (see below).</li>
              <li>Select a License option (see below).</li>
              <li>Check the metadata Preview.</li>
              <li>Click on Upload.</li>
            </ol>
            <p><strong>Learning object type*</strong></p>
            <p>When uploading an OER, you must specify a Learning object type. This metadata describes the educational nature of the resource. The options available are: assessment, audio recording, case study, course, data, diagram, drill and practice, experiment, game, image, lesson plan, map, other, presentation, questionnaire, reference work, script, sheet music, simulation, software application, text, textbook, video, web page, web portal, worksheet.</p>
            <p><strong>Audience</strong></p>
            <p>The target audience for the resource may be specified optionally. This field supports pedagogical classification but is not mandatory. It is a free-text field. Possible entries include, for example: undergraduate students, postgraduate students, teacher training students, advanced learners or teachers.</p>
            <p><strong>License*</strong></p>
            <p>As these are OERs, only open Creative Commons licenses are available in the license field:</p>
            <ul>
              <li>CC BY 4.0 International</li>
              <li>CC BY-SA 4.0 International</li>
              <li>CC BY-NC 4.0 International</li>
              <li>CC BY-NC-SA 4.0 International</li>
            </ul>
            <p>Other license options (e.g. All rights reserved) are not available here.</p>
            <p>Note: The choice of license determines how the OER may be reused, adapted and distributed. Legal issues should therefore be clarified before uploading.</p>
            <p><strong>Access restrictions (not available)</strong></p>
            <p>The Access Permissions tab is not available when uploading OER. OER should be openly accessible, and therefore, access restrictions would contradict the OER principle. All OER in PHAIDRA are therefore publicly accessible (preview and download). The metadata is – as with all PHAIDRA objects – publicly visible.</p>

            <!-- 8 -->

        </section>

        <section v-show="isChapter('s8')">
        <h2 id="s8">8. Editing objects after upload</h2>
            <p>Digital objects in PHAIDRA can also be modified or expanded after upload. This includes changes to metadata, adding the object to collections, or creating links to other objects. Access restrictions can also be assigned, modified or removed. All editing functions are available exclusively to the owners of an object.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
            </ol>
            <p>Depending on the object type, various editing options are available there:</p>
            <ul>
              <li>Edit metadata,</li>
              <li>Add to a collection,</li>
              <li>Upload related object,</li>
              <li>Access rights,</li>
              <li>Links.</li>
            </ul>
            <p>The following sub-sections describe these functions in detail.</p>

            <h3>8.1. Edit metadata</h3>
            <p>After uploading, the metadata for your own objects can be updated, corrected or expanded. This is particularly useful if information changes, new findings become available or additional details need to be added. Editing affects only the metadata, not the file itself.</p>
            <p><strong>Typical use cases for metadata editing</strong></p>
            <ul>
              <li>Adding a more detailed description, further roles or bibliographic details if the object has become part of a publication;</li>
              <li>Adding persistent identifiers (e.g. DOIs) that were assigned retrospectively or were not yet known at the time of upload;</li>
              <li>Adding multilingual metadata;</li>
              <li>Refining the classification using additional ÖFOS terms;</li>
              <li>Adding citations from newly published articles;</li>
              <li>Updating links;</li>
              <li>Correcting typos; etc.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on Edit metadata → The metadata editor opens, with the same structure as in the original upload.</li>
              <li>Make the necessary edits.</li>
              <li>Click Save at the bottom of the editor → The detailed view is updated; the changes are immediately visible.</li>
            </ol>
            <p><strong>Which metadata can be edited?</strong></p>
            <p>In principle, all content-related metadata fields can be changed: title and subtitle, description, keywords, role, ÖFOS classification, organisational unit and other (optional) fields.</p>
            <p>The information in these metadata fields can be corrected or supplemented, and the fields themselves can be duplicated or expanded. All changes take effect immediately after saving.</p>
            <p><strong>Which fields cannot be edited?</strong></p>
            <p>Certain metadata cannot be changed retrospectively for legal or technical reasons:</p>
            <p><strong>Resource type (technical object type)</strong><br />The technical object type (image, audio, video, PDF document, other documents/data, collection) is fixed after upload. The corresponding field is greyed out in the editor.</p>
            <p><strong>License</strong><br />Licenses generally cannot be changed after upload. There is only one exception: switching from All Rights Reserved to an open license or the Public Domain Mark is permitted (provided the legal situation allows it). However, it is not possible to switch from an open license to All Rights Reserved or to switch between different licenses. This is to achieve legal certainty for users and clear conditions for reuse.</p>
            <p>Note: Changes to metadata do not create a new version of the object. Versioning only occurs when a new file is uploaded (see Chapter 8 Editing objects retrospectively → 8.3.).</p>
            <p><strong>Adding a DOI to the metadata retrospectively</strong></p>
            <p>If a DOI has been assigned to an object after upload, it must be entered manually into the object’s metadata.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on Edit metadata → The metadata editor opens.</li>
              <li>In the metadata editor, click on + Add metadata field.</li>
              <li>Select the ‘Alternative Identifier’ field from the list and add it.</li>
              <li>In the ‘Identifier Type’ field, select the ‘DOI’ option (this is usually the default option).</li>
              <li>Enter the DOI in the Identifier field.</li>
              <li>Click Save.</li>
            </ol>
            <p>After saving, the DOI is stored in the object’s metadata and automatically displayed in the Other links and identifiers section.</p>
            <p>Further information on DOIs can be found in Chapter 5, Persistent Identifiers in PHAIDRA.</p>

            <h4>8.1.1. Editing metadata for multiple objects</h4>
            <p>Power users and administrators can safely apply the same metadata change to several search results. Select the objects in Search or My Objects, open Selected results and choose Edit metadata.</p>
            <ol>
              <li>Under Fields / values to remove, add every field value that should be removed. A value is removed only when it matches exactly.</li>
              <li>Under Fields / values to add, add every new field value. Existing equal values are not duplicated.</li>
              <li>To replace a value, add the same field to both forms and enter the old and new value respectively. The new value is added only if the old value exists.</li>
              <li>Click Continue, review the list of eligible objects, and click Start. Non-administrators can edit only their own selected objects.</li>
            </ol>
            <p>The list shows successful, failed and skipped objects. Stop pauses the queue after the current object; Continue resumes it. Progress is retained in the browser until Close editor is selected. Titles, alternative identifiers, resource types and technical fields are not available for bulk editing. Except for administrators, a license can be changed only when the current license is All rights reserved.</p>
            <p><strong>Structured metadata fields</strong><br />For fields composed of several nested values, the complete structure must match. Object-key and list order do not affect the comparison, and resolved display labels are ignored. Partial matching of individual subfields is not supported. For example, entering only the title of an Is contained in value does not match an existing value that also contains a publisher, series, roles or identifiers. To remove or replace it, enter the complete structured value. This conservative comparison prevents richer metadata from being removed accidentally.</p>

            <h3>8.2. Adding an object to a collection</h3>
            <p>Digital objects can be assigned to one or more collections. This can also be done via an object’s editing area. As collections play a central structuring role in PHAIDRA, details on working with collections are covered in detail in Chapter 9: Collections.</p>
            <p>The following section briefly describes how to add an object to a collection from the detailed view.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on ‘Add to Collection’.</li>
              <li>Select the target collection.</li>
            </ol>
            <p>The object immediately becomes a member of the collection. In the object’s detailed view, the box ‘This object is in collection’ appears in the information and function area (on the right). This displays all the collections to which the object belongs. Clicking on it takes you directly to the relevant collection.</p>

            <h3>8.3. Upload related object</h3>
            <p>PHAIDRA allows you to create a new, linked object based on an existing digital object. This is particularly useful when two digital objects are related in terms of content, technology or structure (e.g. the front and back of a digitised item, alternative formats, new versions, supplementary materials).</p>
            <p><strong>Available relationship types</strong></p>
            <ul>
              <li><strong>… refers to …</strong><br />Very general, flexible relationship; suitable for supplementary materials (e.g. a supplement, additional data, related documentation).</li>
              <li><strong>… is the reverse side of …</strong><br />For digitised versions of physical objects with a front and a back (e.g. coins, postcards, manuscript pages).</li>
              <li><strong>… is a preview image of …</strong><br />When a separate image is to serve as a thumbnail or representation.</li>
              <li><strong>… is a new version of …</strong><br />For versioning (e.g. corrected records, updated documents, revised reports).</li>
              <li><strong>… is an alternative format of …</strong><br />When the same content is available in a different technical format.</li>
              <li><strong>… is an alternative version of …</strong><br />For objects with related content but not necessarily sequentially versioned (e.g. adapted versions, translations).</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on Upload related object → A window appears showing the various relationship types that determine how the new object is linked to the existing one.</li>
              <li>Select the relevant connection type.</li>
              <li>Click on Next → The metadata editor opens, as for a regular upload.</li>
              <li>Add the file for the new object.</li>
              <li>Fill in the metadata fields.</li>
              <li>Assign access permissions (optional).</li>
              <li>Check the preview.</li>
              <li>Click Save.</li>
            </ol>
            <p>Once the upload is complete, the new object is automatically linked to the source object. The connection created appears in the detailed view of the digital object, in the information and functions area (on the right), in the relevant section, e.g. ‘Versions’ or ‘Back of’ (the exact display format depends on the selected connection type). In addition, the newly created object also shows the relationship to the source object (bidirectional representation).</p>

            <h3>8.4. Edit access rights</h3>
            <p>The access rights for an object can be changed retrospectively – provided you are the owner of the object. Changes affect only access to the file (preview and download), but not the metadata, which always remains publicly visible.</p>
            <p>Using the Access rights function, you can assign new restrictions, adjust existing restrictions, set or change an expiry date, or remove restrictions entirely. All available options and their meanings are explained in detail in Chapter 6 Creating Objects → 6.2.2. There you will find, among other things: differences between access types, options for individuals, groups and organisational units, as well as how expiry dates work.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on Access rights → The metadata editor opens in the Access rights tab.</li>
              <li>Make the necessary changes.</li>
              <li>Click Save → The changes take effect immediately.</li>
            </ol>

            <h4>8.4.1. Editing access rights for multiple objects</h4>
            <p>Power users and administrators can safely apply access restrictions to multiple search results. Select the objects in Search or My Objects, open Selected results and choose Edit access rights.</p>
            <ol>
              <li>Under Access restrictions to remove, define the exact rules to remove.</li>
              <li>Under Access restrictions to add, define the rules to add. Equal existing rules are not duplicated.</li>
              <li>To replace a rule, including changing its expiration date, add the same rule type to both forms and enter the old and new rule respectively. The new rule is added only when the old rule exists.</li>
              <li>Click Continue, review the eligible objects, and click Start. Non-administrators can edit only their own selected objects. Collections are excluded because their metadata cannot be access-restricted.</li>
            </ol>
            <p>A rule matches only when its type, value and expiration date are equal. A rule without an expiration date therefore does not match the same rule with an expiration date. The list marks successful, failed and skipped objects. Stop pauses the queue after the current object; Continue resumes it. Progress is retained in the browser until Close editor is selected.</p>

            <h3>8.5. Establishing links to other objects</h3>
            <p>Whilst the Upload Related Object function (see Chapter 8 Editing objects retrospectively → 8.3.) is used to create a new related object, the Connections function can be used to establish a relationship with an existing object in PHAIDRA. This allows to create content-related, technical or structural connections retrospectively – regardless of when the object was uploaded.</p>
            <p><strong>Available connection types</strong></p>
            <ul>
              <li><strong>… refers to …</strong><br />Very general, flexible relationship; suitable for supplementary materials (e.g. a supplement, additional data, related documentation).</li>
              <li><strong>… is the reverse side of …</strong><br />For digitised versions of physical objects with a front and back (e.g. coins, postcards, manuscript pages).</li>
              <li><strong>… is a preview image of …</strong><br />When a separate image is to serve as a thumbnail or representation.</li>
              <li><strong>… is a new / older version of …</strong><br />For versioning (e.g. corrected records, updated documents, revised reports).</li>
              <li><strong>… is an alternative format of …</strong><br />When the same content is available in a different technical format.</li>
              <li><strong>… is an alternative version of …</strong><br />For objects with related content but not necessarily sequentially versioned (e.g. adapted versions, translations).</li>
              <li><strong>… has collection members …</strong><br />For adding sub-collections to an existing collection (for structured collections).</li>
              <li><strong>… has members …</strong><br />For adding other objects to an existing collection.</li>
              <li><strong>… has a track …</strong><br />For adding subtitle files or transcripts.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Click on Connections → A window appears for entering the relation type, which determines how the object is linked to another existing object.</li>
              <li>Select the relevant relation type.</li>
              <li>In the object search bar to the right, find and select the relevant object using free-text search and the object number.</li>
              <li>Click on Add.</li>
            </ol>
            <p>Once the relationship has been successfully created, a green confirmation box (Relationship successfully added) appears briefly and the new relationship is displayed in an overview in the same window. It can be deleted at any time using the red bin icon.</p>
            <p>After clicking on ‘Back to detailed view’, the object page is reloaded. There, the created link now appears in the information and function area (on the right) in the relevant section, e.g. ‘Versions’ or ‘Is reverse side of’ (the exact display format depends on the selected link type). In addition, the newly created object also shows the relationship to the source object (bidirectional representation).</p>

            <!-- 9 -->

        </section>

        <section v-show="isChapter('s9')">
        <h2 id="s9">9. Collections</h2>
            <p>Collections are structural objects in PHAIDRA that serve to organise digital objects in a meaningful context. Unlike archive folders or containers, collections do not contain files, but consist solely of metadata and links to other PHAIDRA objects (so-called members of the collection).</p>
            <p>Collections are particularly suitable for:</p>
            <ul>
              <li>thematic groupings,</li>
              <li>presenting research results,</li>
              <li>structuring heterogeneous materials,</li>
              <li>teaching materials and course handouts,</li>
              <li>digital collections from projects or archives.</li>
            </ul>
            <p>Note: Objects assigned to one or more collections remain completely independent. They retain their own metadata, identifiers, access rights and licenses.</p>

            <h3>9.1. Creating a collection</h3>
            <p>Like individual objects or archive folders, Collections are created via the standard upload workflow in PHAIDRA (see Chapter 6 Creating objects → 6.2.). The process therefore begins in exactly the same way as for any other object. The actual differences only become apparent in the metadata editor.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Select the Upload tab in the navigation menu.</li>
              <li>Click on Create new object → The metadata editor opens.</li>
              <li>Select the object type Collection.</li>
            </ol>
            <p>From this point onwards, Collections differ in several respects from objects that contain files.</p>
            <p><strong>Collection-specific properties in the metadata editor</strong></p>
            <p>As usual, the metadata editor offers the three tabs: Metadata, Access rights, Preview and DOI Import. Many functions are identical to those for creating a single object, but the following important differences apply:</p>
            <p><strong>No file upload</strong></p>
            <p>Collections do not contain their own files. Therefore, the ‘File to upload’ field and the Object type (e.g. photograph, slide, etc.) are omitted from the Metadata tab. Collections consist exclusively of metadata and references to other objects.</p>
            <p><strong>Mandatory fields for collections</strong></p>
            <p>The following metadata must also be completed for collections (as with individual objects; see Chapter 6 Creating objects → 6.2.1.1.):</p>
            <ul>
              <li>*Title</li>
              <li>*Description</li>
              <li>*Keywords</li>
              <li>*Role (persons and/or institutions)</li>
              <li>*Association</li>
            </ul>
            <p>The License field is not available or required, as Collections do not contain their own files (rights are granted exclusively at the level of member objects).</p>
            <p><strong>Optional metadata fields</strong></p>
            <p>All optional fields (see Chapter 6 Creating objects → 6.2.1.2.) can also be used for Collections, e.g. project data, bibliographic details, terminology services or accessibility information. A Collection can therefore be described in just as much detail as any other object.</p>
            <p><strong>Preview</strong></p>
            <p>The Preview tab displays a summary of all metadata before the collection is created. If everything is correct: click Upload → The collection is created and is assigned a PHAIDRA URL and a handle. Once uploaded, it is immediately visible (unless otherwise restricted) and appears under My Objects. It does not yet contain any members — these must be added in the next step (see Chapter 9 Collections → 9.2.1.).</p>

            <h3>9.2. Managing members</h3>
            <p>A collection is only complete once digital objects or sub-collections have been added to it. PHAIDRA therefore offers functions to add, remove or reorder objects within the collection.</p>

            <h4>9.2.1. Adding objects to a collection</h4>
            <p>PHAIDRA offers two options for adding digital objects or other collections to a collection:</p>
            <ul>
              <li>by selecting objects or other collections in the My Objects tab or via the search function (suitable for multiple objects/sub-collections at once),</li>
              <li>directly from the detailed view of an object or another collection (suitable for individual objects/sub-collections).</li>
            </ul>
            <p>To be able to add digital objects or sub-collections to a collection yourself, you must be the owner of the collection. However, you do not need to be the owner of the digital objects or sub-collections that you add to a collection. This means that third-party objects can also be included in your collection (e.g. for curated collections, thematic overviews, OER collections, etc.).</p>
            <p>In principle, an object can be a member of several different collections at the same time.</p>
            <p>Assigning an object to a collection does not alter the object itself: metadata, access permissions, license and persistent identifier remain unchanged. Collections are purely structural levels – they provide context, but do not create new rights or new files.</p>
            <p>Collections can contain any number of digital collections and sub-collections.</p>
            <p><strong>Workflow option 1: Add objects via My Objects or Search</strong></p>
            <p>This option is particularly suitable when several objects are to be added to a collection at once. It works both in the My Objects tab (for your own objects) and in the Search tab (for your own and/or third-party objects).</p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>As required: open the My Objects tab (for your own objects) or the Search tab (for your own and/or third-party objects).</li>
              <li>Click the ‘Select search results’ button above the results list → Checkboxes appear in front of the objects.</li>
              <li>Tick the boxes next to all objects to be added to the collection.</li>
              <li>Below the search bar, click on the ‘Selected results (…)’ button.</li>
              <li>Select the ‘Add to Collection’ option.</li>
              <li>Select the target collection → The relevant objects are added to the selected collection as members.</li>
            </ol>
            <p><strong>Workflow option 2: Add objects from the detailed view</strong></p>
            <p>This option is suitable if a single object or a small number of objects are to be specifically added to one or more collections (see also Chapter 8 Editing objects retrospectively → 8.2.). It is only possible for your own objects, as the object’s editing area is used here.</p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant object in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box.</li>
              <li>Select the option to add to collection (see Chapter 8 Editing objects retrospectively → 8.2.).</li>
              <li>Select the target collection → The relevant object is added as a member of the selected collection.</li>
            </ol>
            <p>In the detailed view of the object or objects, the ‘This object is in collection’ box now appears in the information and function area (on the right). All collections to which the object or objects belong are listed there. Clicking on the collection title opens the detailed view of the corresponding collection directly.</p>

            <h4>9.2.2. Removing objects from a collection</h4>
            <p>Removing member objects is possible at any time for owners of the relevant collection and affects only the assignment of the objects to the collection, not the objects themselves. The affected objects remain in PHAIDRA and retain their metadata, identifiers, access permissions and licenses.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant collection in the detailed view.</li>
              <li>Scroll down to the Members section. To the right of each listed object is a red bin icon (Remove from Collection).</li>
              <li>Click on the bin icon next to the relevant object → The assignment is immediately revoked.</li>
            </ol>
            <p>This does not delete the object, but merely removes it from this collection.</p>

            <h4>9.2.3. Sorting members</h4>
            <p>The order of the member objects in a collection determines how they are displayed to users in the detailed view of that collection. It can be changed by the collection owner if required. PHAIDRA offers two different sorting methods for this:</p>
            <ul>
              <li><strong>Drag &amp; Drop</strong><br />Visual sorting, ideal for smaller collections or intuitive reordering.</li>
              <li><strong>Text input</strong><br />Sorting by position numbers, particularly suitable for large collections or precise sorting requirements.</li>
            </ul>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the relevant collection in the detailed view.</li>
              <li>In the information and function area (on the right), scroll down to the Edit box. Two sorting methods are available there:</li>
              <li>
                a) Sort members (drag &amp; drop)<br />Opens a window with a list of all members. Each object can be dragged and moved using the mouse.<br />
                b) Sort members (text input)<br />Opens a list in which the new order can be assigned based on the members’ persistent identifiers.
              </li>
              <li>Click on Save → The new order is visible immediately.</li>
            </ol>

            <!-- 10 -->

        </section>

        <section v-show="isChapter('s10')">
        <h2 id="s10">10. Object lists</h2>
            <p>Object lists are a simple tool in PHAIDRA for temporarily collecting search results or selected objects so that they can be retrieved later or shared with others. They allow you to save a selection of digital objects (files, archive folders, etc.) and/or collections in a list and generate a link for it.</p>
            <p><strong>Typical use cases</strong></p>
            <ul>
              <li>Compiling a list of interesting objects for colleagues,</li>
              <li>Creating a wish list for your own research,</li>
              <li>Temporarily saving search results,</li>
              <li>Preparing a future collection.</li>
            </ul>
            <p>Object lists differ significantly from collections: they do not have their own metadata or persistent identifiers, do not represent a structural level within the repository, and do not fulfil a long-term archiving function. However, they can be created quickly, can be modified or deleted at any time, and serve to support research and provide a better overview.</p>

            <h3>10.1. Create a new object list</h3>
            <p>You can only work with object lists after logging in. Once logged in, the Object Lists tab appears in the navigation bar. Clicking on it opens an overview of all object lists that you have already created.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Select the Object Lists tab in the navigation bar.</li>
              <li>Click on ‘Create new object list’.</li>
              <li>Enter a name for the object list.</li>
              <li>Click on Create → The new object list is created and appears immediately in the overview.</li>
            </ol>

            <h3>10.2. Adding objects to an object list</h3>
            <p>Adding objects to an object list works in a similar way to Collections (see Chapter 9 Collections → 9.2.1.). Any number of objects can be added; third-party objects (belonging to other owners) can also be included. The objects themselves remain unchanged (no changes to metadata, licenses or rights).</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Search tab in the navigation bar.</li>
              <li>Search for the relevant objects or collections.</li>
              <li>Click the ‘Select results’ button.</li>
              <li>Tick the checkboxes for all relevant results.</li>
              <li>Click on Selected results (…) and add to object list.</li>
              <li>Select target object list → The selected objects are added to the object list.</li>
            </ol>

            <h3>10.3. Edit object list</h3>
            <p>Object lists can be customised or expanded. Editing is only possible after logging in and affects only the list, not the objects it contains.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Object Lists tab in the navigation bar.</li>
              <li>In the overview of object lists, click the pencil icon (Edit) next to the relevant list.<br />→ The object list opens and displays an overview of all objects it contains, each with a title and persistent identifier.<br />Several functions are available for managing the object list:</li>
              <li>
                a) Removing objects from the object list<br />Next to each object is a red bin icon. Clicking on the icon removes the object from the object list (the object itself remains stored in PHAIDRA).<br />
                b) Adding objects to a collection<br />By clicking the ‘Add objects to collection’ button, all objects in the object list can be added to a collection at once.<br />
                c) Create a public link to the object list<br />A link to the object list can be generated using the ‘Create public link’ button. This is not a persistent identifier, but a simple link that is suitable, for example, as a personal watchlist or for sharing with colleagues.
              </li>
            </ol>

            <h3>10.4. Deleting an object list</h3>
            <p>Object lists can be deleted at any time. Deletion completely removes the object list, whilst all objects it contains remain unchanged in PHAIDRA.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Object Lists tab in the navigation bar.</li>
              <li>In the overview of object lists, click the red bin icon (Delete) next to the relevant list.<br />→ A window opens to confirm the deletion request.</li>
              <li>Click on Delete → The object list is deleted (the objects themselves remain stored in PHAIDRA).</li>
            </ol>

            <!-- 11 -->

        </section>

        <section v-show="isChapter('s11')">
        <h2 id="s11">11. Groups</h2>
            <p>Groups in PHAIDRA are user groups, not object groups. They are used to group several users together in order to grant access rights to objects collectively to this group. Typical use cases include project teams or working groups that need to access the same – restricted-access – objects. Working with groups is only possible after logging in.</p>
            <p>After logging in to PHAIDRA, the Groups tab appears in the navigation bar. Clicking on it opens an overview of all the groups you have created.</p>

            <h3>11.1. Create a new group</h3>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Groups tab in the navigation bar → The group overview opens.</li>
              <li>Click on Create new group.</li>
              <li>Enter a name for the group.</li>
              <li>Click on Create → The group is created and displayed in the overview, showing the name, creation date and date of the last modification.</li>
            </ol>

            <h3>11.2. Adding users to a group</h3>
            <p>Once a group has been created, users can be added.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Groups tab in the navigation bar → The group overview opens.</li>
              <li>In the group overview, click the pencil icon (Edit) next to the relevant group → The group’s edit view opens.</li>
              <li>Click on ‘Username search’ below the list → A search window opens.</li>
              <li>Search for usernames in the search bar (Note: the search is not by person’s name).</li>
              <li>Select the relevant username and click Select → The user is added to the group.</li>
            </ol>

            <h3>11.3. Using groups for access rights</h3>
            <p>By using groups, access rights to objects can be granted to a specific group of users. Groups can be used both when uploading an object and subsequently when editing access rights.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Depending on your needs, either create a new object (see Chapter 6: Creating Objects) or edit an existing object (see Chapter 8: Editing Objects Later).</li>
              <li>In the object’s metadata editor, open the Access rights tab.</li>
              <li>Scroll down to the section Restrict access rights to particular groups → The list displays all the groups you have created yourself.</li>
              <li>Select the relevant group.</li>
              <li>Click Confirm → All members of the selected group are granted access to the object (preview and download).</li>
            </ol>
            <p>Once confirmed, any new members added to the group at a later date will automatically be granted access to the object. Group members who are removed will lose access accordingly. The rule takes effect immediately and can be changed or removed at any time.</p>
            <p>Note: A detailed description of all (other) options in the Access rights tab can be found in Chapter 6 Creating Objects → 6.2.2.</p>

            <h3>11.4. Removing users from groups</h3>
            <p>Users can be removed from a group at any time. This has an immediate effect on all objects for which the relevant group is used for access rights.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Groups tab in the navigation bar → The group overview opens.</li>
              <li>Click the pencil icon (Edit) next to the relevant group → The group’s edit view opens, displaying all current group members.</li>
              <li>Click on the red bin icon (Delete) next to the person to be removed → The user is immediately removed from the group.</li>
            </ol>
            <p>The removed person or account immediately loses access to all objects for which this group is used as an access rule. The objects themselves remain unchanged. Other group memberships of the person or account remain unaffected.</p>

            <h3>11.5. Deleting groups</h3>
            <p>Groups can be deleted entirely if they are no longer required.</p>
            <p><strong>Workflow</strong></p>
            <ol>
              <li>Log in to PHAIDRA.</li>
              <li>Open the Groups tab in the navigation bar → The group overview opens.</li>
              <li>Click on the bin icon (Delete) next to the relevant group.</li>
              <li>Confirm the action by clicking on Delete → The group will be completely removed.</li>
            </ol>
            <p>Note: Deleting a group does not delete any objects. Access permissions that referred to this group will become invalid → The affected objects will then either be publicly accessible (unless there are other restrictions) or protected by other access rules. Deleting a group cannot be undone.</p>

            <!-- 12 -->

        </section>

        <section v-show="isChapter('s12')">
        <h2 id="s12">12. PHAIDRA Sandbox (test environment)</h2>
            <p>The PHAIDRA Sandbox is a non-public test environment in which users can practise uploading, describing and organising objects in PHAIDRA. It is intended solely for testing, training and demonstration purposes for both users and Support, and is not a long-term archive. Using the PHAIDRA Sandbox is particularly helpful unexperienced PHAIDRA users, for practising the upload workflow, and for testing metadata and organisational structures.</p>

            <h3>12.1. Access</h3>
            <p>Whether a Sandbox is available, its address and any network requirements are decided by the repository.</p>
            <p>Login is possible via the same account as in the production system (see Chapter 2 Login and Home Page → 2.1.).</p>

            <h3>12.2. Differences from the production instance</h3>
            <p>The Sandbox largely corresponds to the PHAIDRA production environment, but has some important differences:</p>
            <p><strong>Accessibility</strong><br />Content in the Sandbox is not publicly visible. The Sandbox is intended exclusively for testing, training and demonstration purposes.</p>
            <p><strong>Persistent identifiers</strong><br />Objects in the Sandbox are not assigned a handle or a DOI. Only internal sandbox URLs are assigned. The button for requesting DOIs for your own objects is not available.</p>
            <p><strong>OER upload</strong><br />The special OER upload workflow is not available in the Sandbox.</p>
            <p><strong>Visual distinction</strong><br />To distinguish it more clearly from the production system, the Sandbox user interface is orange, whilst PHAIDRA itself is blue.</p>

            <h3>12.3. Functionality</h3>
            <p>The following functions are available – as in the production system – and can be tested:</p>
            <ul>
              <li>Uploading files,</li>
              <li>Management of digital objects,</li>
              <li>Use of the metadata editor,</li>
              <li>Access management,</li>
              <li>Creation and use of templates, collections, groups and object lists.</li>
            </ul>

            <h3>12.4. Handling data</h3>
            <p>Even though the Sandbox is not a public platform, the following applies: You may only upload data for which you hold the relevant rights. Alternatively, we recommend using dummy or test files.</p>
            <p>The Sandbox is reset regularly. All content may be deleted at any time without prior notice. The permanent storage of data in the Sandbox is therefore not guaranteed.</p>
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
  name: 'p-help-eng',
  mixins: [helpChapter],
  components: {
    PHelpChapterNav
  }
}
</script>

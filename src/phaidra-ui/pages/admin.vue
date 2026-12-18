<template>
  <v-container class="pa-0 mt-2" fluid>
    <h1 class="d-sr-only">{{$t('Admin')}}</h1>
    <div class="mb-4"><strong>Note:</strong> Config is cached in each worker, don't forget to restart phaidra-api to apply changes.</div>
    <v-layout class="admin-layout">
      <v-navigation-drawer permanent width="280" class="admin-navigation">
        <v-list v-model:opened="openAdminNavigation" open-strategy="multiple" nav density="compact">
          <v-list-group value="config">
            <template #activator="{ props }">
              <v-list-item v-bind="props" :title="$t('Config')" />
            </template>
            <v-list-group value="config-public">
              <template #activator="{ props }">
                <v-list-item v-bind="props" :title="$t('Public')" />
              </template>
              <v-list-item
                v-for="item in publicNavigationItems"
                :key="item.value"
                :title="$t(item.title)"
                :active="activetab === 'config' && activeConfigSection === 'public' && activetab2 === item.value"
                color="primary"
                @click="selectConfigSection('public', 'activetab2', item.value)"
              />
            </v-list-group>
            <v-list-group value="config-private">
              <template #activator="{ props }">
                <v-list-item v-bind="props" :title="$t('Private')" />
              </template>
              <v-list-item
                v-for="item in privateNavigationItems"
                :key="item.value"
                :title="$t(item.title)"
                :active="activetab === 'config' && activeConfigSection === 'private' && activetabprivate === item.value"
                color="primary"
                @click="selectConfigSection('private', 'activetabprivate', item.value)"
              />
            </v-list-group>
            <v-list-group value="config-impexp">
              <template #activator="{ props }">
                <v-list-item v-bind="props" :title="$t('Import/Export')" />
              </template>
              <v-list-item
                v-for="item in importExportNavigationItems"
                :key="item.value"
                :title="$t(item.title)"
                :active="activetab === 'config' && activeConfigSection === 'impexp' && activetabimpexp === item.value"
                color="primary"
                @click="selectConfigSection('impexp', 'activetabimpexp', item.value)"
              />
            </v-list-group>
          </v-list-group>
          <v-list-item :title="$t('Users')" :active="activetab === 'users'" color="primary" @click="activetab = 'users'" />
          <v-list-item :title="$t('Terms of use')" :active="activetab === 'termsofuse'" color="primary" @click="activetab = 'termsofuse'" />
          <v-list-item :title="$t('Manage Phaidra')" :active="activetab === 'manage'" color="primary" @click="activetab = 'manage'" />
          <v-list-item :title="$t('Statistics')" :active="activetab === 'stats'" color="primary" @click="activetab = 'stats'" />
        </v-list>
      </v-navigation-drawer>
      <v-main class="admin-content">
        <v-window v-model="activetab">
          <v-window-item value="config">
            <v-card tile>
              <v-row no-gutters>
                <v-col>
                  <v-window v-model="activeConfigSection">
          <v-window-item value="public">
            <v-card tile>
              <v-row no-gutters>
                <v-col>
                  <v-window v-model="activetab2">
                    <v-window-item value="pub-general" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Name of the repository')"
                      v-model="parsedPublicConfigData.title"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6"></v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Favicon SVG (Text)')"
                      v-model="parsedPublicConfigData.faviconText"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="6" class="mt-6"></v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Institution')"
                      v-model="parsedPublicConfigData.institution"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used eg. in HTML document titles and breadcrumbs. To only display the repository name in the HTML document title, set this to the same value as Name of the repository.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Institution URL')"
                      v-model="parsedPublicConfigData.institutionurl"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used eg. in breadcrumbs.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Address')"
                      v-model="parsedPublicConfigData.address"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used eg. in footer.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Phone')"
                      v-model="parsedPublicConfigData.phone"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used eg. in footer.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Email')"
                      v-model="parsedPublicConfigData.email"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used eg. in footer and as a contact address throughout the site.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('OAI data provider')"
                      v-model="parsedPublicConfigData.oaidataprovider"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Used in the EDM schema in OAI-PMH.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Google site verification code')"
                      v-model="parsedPublicConfigData.googlesiteverificationcode"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Use to register the site in your Google Search Console') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Custom JavaScript snippet')"
                      v-model="parsedPublicConfigData.customJavaScript"
                      rows="10"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t('Paste your custom JavaScript code here (e.g., Matomo, Google Analytics, or any other tracking script). The code will be injected into the page head. Leave empty to disable.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('robots.txt content')"
                      v-model="parsedPublicConfigData.robotstxt"
                      rows="10"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t('Indicate to visiting web crawlers and other web robots which portions of the website they are allowed to visit.') }}</v-col>
                </v-row>
              </v-container>
                    </v-window-item>

                    <v-window-item value="pub-functionality" class="pa-8">
              <v-container>
                <v-row justify="start">
                  <v-col>
                    <v-dialog class="pb-4" v-model="templateDialog" width="700px">
                      <template v-slot:activator="{ props: activatorProps }">
                        <v-btn v-bind="activatorProps" color="primary">
                          <v-icon theme="dark" class="mr-4">mdi-script</v-icon>
                          {{ $t("Select submit template") }}
                        </v-btn>
                      </template>
                      <v-card variant="outlined">
                        <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Select submit template") }}</v-card-title>
                        <v-card-text>
                          <p-templates class="mt-4" ref="templates" :items-per-page="5" :id-only="true" :isDefaultSelect="true"
                            :selectedTemplateId="selectedTemplateId" v-on:load-template="onTemplateSelect($event)"></p-templates>
                        </v-card-text>
                        <v-card-actions>
                          <v-spacer></v-spacer><v-btn variant="outlined" @click="templateDialog = false">{{ $t("Cancel") }}</v-btn>
                        </v-card-actions>
                      </v-card>
                    </v-dialog>
                  </v-col>
                  <v-col cols="6" class="mt-3">
                    <v-row>
                      <span>
                        {{
                          $t(
                            "Select which template should be used as the submit form."
                          )
                        }}
                      </span>
                    </v-row>
                    <v-row v-if="selectedTemplateId">
                      <span>
                        {{ $t("Currently selected") }}: {{ selectedTemplateId }}
                      </span>
                    </v-row>
                    <v-row v-else>
                      <span>
                        {{
                          $t(
                            "No template is currently selected. Default submit will be used."
                          )
                        }}
                      </span>
                    </v-row>
                  </v-col>
                </v-row>
                <v-divider class="my-8"></v-divider>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Show delete link')"
                      v-model="parsedPublicConfigData.showdeletebutton"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Only shows/hides the delete button on object's detail page. Does NOT prevent delete via API, if enabledelete is true in private config!") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Owner email override')"
                      v-model="parsedPublicConfigData.owneremailoverride"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("If defined, this email is used as object's owner email on object's detail page. Useful if you want a service email to be contacted in case of enquiries, instead of the original owner.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Languages')"
                      v-model="parsedPublicConfigData.languages"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Comma separated list of languages the language switcher should show.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Validation method')"
                      v-model="parsedPublicConfigData.validationfnc"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Which method should be used to validate metadata forms.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Mark mandatory method')"
                      v-model="parsedPublicConfigData.markmandatoryfnc"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Which method should be used to mark fields as mandatory in submit form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Request DOI email')"
                      v-model="parsedPublicConfigData.requestdoiemail"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Leave empty to disable the 'Request DOI' button.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('PHAIDRA DOI prefix')"
                      v-model="parsedPublicConfigData.phaidra_doi_prefix"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Used to distinguish PHAIDRA DOIs from external DOIs on the object detail page (e.g. 10.25365).") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Use mailto link for Request DOI')"
                      v-model="parsedPublicConfigData.requestdoiusemailto"
                      hide-details
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("If enabled, the 'Request DOI' button will open a mailto link instead of sending an email through the API.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Additional downloadable datastreams')"
                      v-model="parsedPublicConfigData.downloadabledatastreams"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Comma-separated list of additional datastreams IDs to show as download links in object detail metadata box (e.g., MUSEO, BOOKINFO).") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Base search ANDs')"
                      v-model="parsedPublicConfigData.searchbaseands"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("These conditions will be always added to the array of AND conditions of the search query.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Show Groups link')"
                      v-model="parsedPublicConfigData.groups"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Show link to 'Groups' in navigation.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Hide breadcrumbs on homepage')"
                      v-model="parsedPublicConfigData.hideBreadcrumbsOnHomepage"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Show/Hide breadcrumbs on homepage.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Hide forgot password button')"
                      v-model="parsedPublicConfigData.hideForgotPasswordButton"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Hide the 'Forgot your password?' button on the login page.") }}</v-col>  
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Hide institution name by default.')"
                      v-model="parsedPublicConfigData.hideInstitutionName"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Show/Hide institution name in breadcrumbs.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Upload preview')"
                      v-model="parsedPublicConfigData.forcePreview"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Move upload button to preview tab in submit form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable feedback')"
                      v-model="parsedPublicConfigData.feedback"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Enable tab for 'Feedback' in Upload form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Disable checksum')"
                      v-model="parsedPublicConfigData.disableChecksum"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Disable Add file checksum button in Upload form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Disable collection member thumbnail')"
                      v-model="parsedPublicConfigData.disablecollectionmemberthumbnail"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("When disabled, collection thumbnails only use an explicit isThumbnailFor relationship (or the default collection icon). When enabled (default), the oldest/first member is used as the collection thumbnail.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Disable Uploader')"
                      v-model="parsedPublicConfigData.disableUploader"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Disable showing uploader in object detail box.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable DOI import')"
                      v-model="parsedPublicConfigData.doiImport"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Enable tab for 'Metadata-Import via DOI' in Upload form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-select
                      :label="$t('Available MARC mappings')"
                      v-model="parsedPublicConfigData.marcimportmappings"
                      :items="marcImportMappingOptions"
                      item-title="title"
                      item-value="value"
                      multiple
                    ></v-select>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t('Mappings users can select during catalog import.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable Resource Link')"
                      v-model="parsedPublicConfigData.enableresourcelink"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Enable upload of Resource/Link object in submit form.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Disable Association parent selection')"
                      v-model="parsedPublicConfigData.isParentSelectionDisabled"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Disable parent selection in Association dropdown and in tree view.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Hide page start/end in Is contained in field')"
                      v-model="parsedPublicConfigData.hideContainedInPages"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">
                    {{ $t("If enabled, the page start and page end inputs inside the 'Is contained in' field will be hidden in submit forms and editors.") }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Extended Contribution by default')"
                      v-model="parsedPublicConfigData.extendedContribution"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">
                    {{ $t("If enabled, the default submit form shows the extended Contribution section instead of the simple role fields.") }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Keyword max length')"
                      v-model="parsedPublicConfigData.keywordMaxLength"
                      type="number"
                      min="1"
                      hide-details
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">
                    {{ $t("Maximum number of characters allowed for each keyword. Default is 50.") }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Search mass-selection limit')"
                      v-model="parsedPublicConfigData.searchSelectionLimit"
                      type="number"
                      min="1"
                      hide-details
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">
                    {{ $t("Maximum number of search results that can be selected at once. Default is 100.") }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable Add Annotation')"
                      v-model="parsedPublicConfigData.addannotation"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Enable tab for 'Add Annotation' in Preview.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Disable image tools')"
                      v-model="parsedPublicConfigData.disableimagetools"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Hide image manipulation tools (rotate, flip, brightness, contrast) in the book viewer.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Access restrictions: show persons')"
                      v-model="parsedPublicConfigData.accessrestrictions_showpersons"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("This only shows/hides the particular frontend components for rights management. Persons is effective the same as accounts, only we search in names instead of usernames.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Access restrictions: show accounts')"
                      v-model="parsedPublicConfigData.accessrestrictions_showaccounts"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("This only shows/hides the particular frontend components for rights management.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Access restrictions: show eduPersonAffiliation')"
                      v-model="parsedPublicConfigData.accessrestrictions_showedupersonaffiliation"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("This only shows/hides the particular frontend components for rights management.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Access restrictions: show org units')"
                      v-model="parsedPublicConfigData.accessrestrictions_showorgunits"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("This only shows/hides the particular frontend components for rights management.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Access restrictions: show groups')"
                      v-model="parsedPublicConfigData.accessrestrictions_showgroups"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("This only shows/hides the particular frontend components for rights management.") }}</v-col>
                </v-row>
                <v-divider class="my-8"></v-divider>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable cookie banner')"
                      v-model="parsedPublicConfigData.enableCookieBanner"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Show a cookie consent banner at the bottom of the page. Users can dismiss it and it won't show again. The message can be translated via the i18n overrides in Datastructures section.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Cookie banner message')"
                      v-model="parsedPublicConfigData.cookieBannerMessage"
                      :disabled="!parsedPublicConfigData.enableCookieBanner"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Custom cookie banner text. Leave empty to use the default message. Other languages can be added via i18n overrides using this text as the key.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Privacy Policy URL')"
                      v-model="parsedPublicConfigData.cookiePrivacyPolicyUrl"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("URL to your Privacy Policy page. Will be displayed as a link in the cookie banner.") }}</v-col>
                </v-row>
              </v-container>
                    </v-window-item>

                    <v-window-item value="pub-cms" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable info banner')"
                      v-model="parsedPublicConfigData.enableInfoBanner"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Show an informational banner at the top of the page. The message can be translated via the i18n overrides in Datastructures section.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Info banner message (English)')"
                      v-model="parsedPublicConfigData.infoBannerMessage"
                      :disabled="!parsedPublicConfigData.enableInfoBanner"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("English text for the info banner. Other languages can be added via i18n overrides in Datastructures section.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      type="date"
                      :label="$t('Info banner start date')"
                      v-model="parsedPublicConfigData.infoBannerStartDate"
                      :disabled="!parsedPublicConfigData.enableInfoBanner"
                      :max="parsedPublicConfigData.infoBannerEndDate || undefined"
                      :hint="$t('From 00:00 on this date')"
                      persistent-hint
                      clearable
                    ></v-text-field>
                  </v-col>
                  <v-col>
                    <v-text-field
                      type="date"
                      :label="$t('Info banner end date')"
                      v-model="parsedPublicConfigData.infoBannerEndDate"
                      :disabled="!parsedPublicConfigData.enableInfoBanner"
                      :min="parsedPublicConfigData.infoBannerStartDate || undefined"
                      :hint="$t('Until 23:59 on this date')"
                      persistent-hint
                      clearable
                    ></v-text-field>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Optional. When set, the banner is shown from 00:00 on the start date through 23:59 on the end date. Leave empty to show the banner whenever it is enabled.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Header')"
                      v-model="parsedPublicConfigData.cms_header"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Footer')"
                      v-model="parsedPublicConfigData.cms_footer"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Homepage')"
                      v-model="parsedPublicConfigData.cms_home"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Impressum')"
                      v-model="parsedPublicConfigData.cms_impressum"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Contact')"
                      v-model="parsedPublicConfigData.cms_contact"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Code of Ethics')"
                      v-model="parsedPublicConfigData.cms_code_of_ethics"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Editorial Policies')"
                      v-model="parsedPublicConfigData.cms_editorial_policies"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('File Formats')"
                      v-model="parsedPublicConfigData.cms_file_formats"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Submit landing page')"
                      v-model="parsedPublicConfigData.cms_submit"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Help page')"
                      v-model="parsedPublicConfigData.cms_help"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('CSS')"
                      v-model="parsedPublicConfigData.cms_css"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Custom CSS to add to header") }}</v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                    <v-window-item value="pub-data" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Org units')"
                      v-model="data_orgunits_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("The organigram in json structure") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Vocabularies')"
                      v-model="data_vocabularies_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Custom controlled vocabularies") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Object types for resource types (ot4rt)')"
                      v-model="data_ot4rt_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Override featured object types per resource type. JSON hash mapping resourceTypeId -> [objectTypeIds]") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('i18n overrides')"
                      v-model="data_i18n_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Override localisation values") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Facet queries')"
                      v-model="data_facetqueries_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Override facet queries") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Include/exclude search filters')"
                      v-model="parsedPublicConfigData.search_filters_include_exclude"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Use include/exclude controls for facets marked includeExclude in facet queries") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-textarea
                      :label="$t('Affiliations')"
                      v-model="data_affiliations_text"
                    ></v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-4">{{ $t("Affiliations to use for defining access restrictions") }}</v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                    <v-window-item value="pub-ir" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Repository name')"
                      v-model="parsedPublicConfigData.irname"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("Institutional repository name.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Base URL')"
                      v-model="parsedPublicConfigData.irbaseurl"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Institutional repository FQDN") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Adminset')"
                      v-model="parsedPublicConfigData.iradminset"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("The adminset object should be linked to.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Admin account')"
                      v-model="parsedPublicConfigData.iraccount"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("The admin of IR and owner of accepted objects.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Title line')" v-model="parsedPublicConfigData.irtitleline" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository title line.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Phone')" v-model="parsedPublicConfigData.irphone" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository contact phone number.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Email')" v-model="parsedPublicConfigData.iremail" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository contact email.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Office contact email')" v-model="parsedPublicConfigData.irofficecontactemail" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository office contact email.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Office contact phone')" v-model="parsedPublicConfigData.irofficecontactphone" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository office contact phone number.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Primary color')" v-model="parsedPublicConfigData.irprimary" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository primary color.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field :label="$t('Mandatory field background color')" v-model="parsedPublicConfigData.irmandatorybgcolor" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Institutional repository mandatory field background color.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox :label="$t('Enable submit association')" v-model="parsedPublicConfigData.irsubmitassociation" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Allow associating submitted objects with an org unit.') }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox :label="$t('Pure integration')" v-model="parsedPublicConfigData.irpureintegration" />
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t('Enables import from Pure') }}</v-col>
                </v-row>
                <v-row v-for="field in irCmsTemplateFields" :key="field.key">
                  <v-col>
                    <v-textarea
                      :label="$t(field.label)"
                      :hint="$t('Vue template rendered in phaidra-ir. Leave empty to use the built-in content.')"
                      persistent-hint
                      v-model="parsedPublicConfigData[field.key]"
                    />
                  </v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                  </v-window>
                </v-col>
              </v-row>
            </v-card>
          </v-window-item>

          <v-window-item value="private">
            <v-card tile>
              <v-row no-gutters>
                <v-col>
                  <v-window v-model="activetabprivate">
                    <v-window-item value="priv-general" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Alma SRU URL')"
                      v-model="parsedPrivateConfigData.almasruurl"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Used to fetch metadata from catalogue.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('SCIM Endpoint')"
                      v-model="parsedPrivateConfigData.scimendpoint"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Currently used for fetching attributes via /Users/{id}.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Authn gateway") }}</v-card-title>
                      <v-card-text>
                        <div
                          v-for="(client, index) in parsedPrivateConfigData.authngateway.clients"
                          :key="index"
                          class="mb-4"
                        >
                          <v-row>
                            <v-col cols="12" md="4">
                              <v-text-field
                                :label="$t('Client ID')"
                                v-model="client.clientid"
                                autocomplete="off"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="12" md="7">
                              <v-text-field
                                :label="$t('Callback URL')"
                                v-model="client.callbackurl"
                                autocomplete="off"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="12" md="1" class="d-flex align-center">
                              <v-btn color="error" variant="text" @click="removeAuthnGatewayClient(index)">{{ $t('Remove') }}</v-btn>
                            </v-col>
                          </v-row>
                        </div>
                        <v-btn color="primary" variant="text" @click="addAuthnGatewayClient">{{ $t('Add client') }}</v-btn>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Exact client callback URL pairs allowed to receive completed Shibboleth logins.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Handle") }}</v-card-title>
                      <v-card-text>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('Prefix')"
                              v-model="parsedPrivateConfigData.hdlprefix"
                              autocomplete="off"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Handle prefix of the organisation.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('Instance prefix')"
                              v-model="parsedPrivateConfigData.hdlinstanceprefix"
                              autocomplete="off"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("The prefix used in the handle suffix, to specify this repository.") }}</v-col>
                        </v-row>
                        <v-row class="mt-4">
                          <v-col>
                            <v-checkbox
                              :label="$t('Create handle job')"
                              v-model="parsedPrivateConfigData.hdlcreatejob"
                            ></v-checkbox>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Whether handles should be automatically created on upload.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-checkbox
                              :label="$t('Ignore pages')"
                              v-model="parsedPrivateConfigData.hdlignorepages"
                            ></v-checkbox>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("If checked, objects of cmodel Page would not get a handle.") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("SMTP") }}</v-card-title>
                      <v-card-text>
                        <v-row class="mt-4">
                          <v-col>
                            <v-text-field
                              :label="$t('SMTP server')"
                              v-model="parsedPrivateConfigData.smtpserver"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Used when PHAIDRA sends emails.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('SMTP port')"
                              v-model="parsedPrivateConfigData.smtpport"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Used when PHAIDRA sends emails ") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('SMTP user')"
                              v-model="parsedPrivateConfigData.smtpuser"
                              autocomplete="off"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Used when PHAIDRA sends emails ") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('SMTP password')"
                              v-model="parsedPrivateConfigData.smtppassword"
                              type="password"
                              name="smtp-password"
                              autocomplete="new-password"
                              data-1p-ignore
                              data-bwignore="true"
                              data-lpignore="true"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Used when PHAIDRA sends emails.") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("External LDAP") }}</v-card-title>
                      <v-card-text>
                        <v-row class="mt-4">
                          <v-col>
                            <v-checkbox
                              :label="$t('Use external LDAP')"
                              v-model="parsedPrivateConfigData.ldapextenable"
                            ></v-checkbox>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Enable authentication over external LDAP server (only used if user wasn't found in local LDAP).") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP host')"
                              v-model="parsedPrivateConfigData.ldapexthost"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("FDQN of the external LDAP server.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP port')"
                              v-model="parsedPrivateConfigData.ldapextport"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("LDAP port") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP security principal')"
                              v-model="parsedPrivateConfigData.ldapextprincipal"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Used to bind to LDAP and search it.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP security principal password')"
                              v-model="parsedPrivateConfigData.ldapextprincipalpassword"
                              type="password"
                              name="ldap-security-principal-password"
                              autocomplete="new-password"
                              data-1p-ignore
                              data-bwignore="true"
                              data-lpignore="true"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Password of the security principal") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP group search bases')"
                              v-model="parsedPrivateConfigData.ldapextgroupssearchbases"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Where groups should be searched. Semicolon separated.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP user search bases')"
                              v-model="parsedPrivateConfigData.ldapextusersearchbases"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Where users should be searched. Semicolon separated.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('External LDAP user search filter')"
                              v-model="parsedPrivateConfigData.ldapextusersearchfilter"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("{0} will be replaced with username") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("JWT") }}</v-card-title>
                      <v-card-text>
                        <v-row class="mt-4">
                          <v-col>
                            <v-textarea
                              :label="$t('Private key')"
                              v-model="parsedPrivateConfigData.jwtprivkey"
                            ></v-textarea>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Private key to sign the JWT token") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-textarea
                              :label="$t('JWKS json')"
                              v-model="parsedPrivateConfigData.jwks"
                            ></v-textarea>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("To expose via /api/jwks. The key used for SCIM must have kid=scim") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                    <v-window-item value="priv-functionality" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Enable delete')"
                      v-model="parsedPrivateConfigData.enabledelete"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Allows delete of owned objects for normal users. Admin can always delete any object. (This setting only applies in Authorization/authorize which is currently only use on Fedora 6.x instances.)") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Don\'t use Fedora transactions')"
                      v-model="parsedPrivateConfigData.donotusefedoratransactions"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Skips creating a tx on object creation. Used the avoid performance problems in older fedora versions.)") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-checkbox
                      :label="$t('Save remote user personal attributes')"
                      v-model="parsedPrivateConfigData.saveremoteuserpersonalattributes"
                    ></v-checkbox>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Save name, email, affiliation, and organization-unit attributes received from remote identity providers in the local users database.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-select
                      :label="$t('API log level')"
                      :items="logLevelOptions"
                      v-model="parsedPrivateConfigData.loglevel"
                      clearable
                    ></v-select>
                  </v-col>
                  <v-col cols="6" class="mt-6">{{ $t("Minimum log level for phaidra-api. Default is debug if unset. Restart phaidra-api after saving to apply.") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-text-field
                      :label="$t('Username scope to trim')"
                      v-model="parsedPublicConfigData.userscopetotrim"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="6" class="mt-4">{{ $t("I.e. 'example.com'. Then removes 'example.com' from 'user@example.com'. Used for backward compatibility. Should be used with caution: Don't use on instances where users from multiple organisations can login!") }}</v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Reporting") }}</v-card-title>
                      <v-card-text>
                        <v-row class="mt-4">
                          <v-col cols="12" md="6">
                            <v-btn
                              color="primary"
                              :loading="reportSending"
                              :disabled="reportSending"
                              @click="sendReportNow"
                            >{{ $t('Send report now') }}</v-btn>
                          </v-col>
                          <v-col cols="12" md="6" class="mt-2 mt-md-6">{{ $t('Send the daily report email immediately using the configuration already saved on the server. Save admin settings first if you changed reporting options.') }}</v-col>
                        </v-row>
                        <v-row class="mt-4">
                          <v-col>
                            <v-text-field
                              :label="$t('Reporting email')"
                              v-model="parsedPrivateConfigData.reportingemail"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Email address to receive daily reports.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-checkbox
                              :label="$t('Include storage information')"
                              v-model="parsedPrivateConfigData.reportingincludestorage"
                            ></v-checkbox>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Include Fedora and Imageserver storage tables in daily reports.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-card-title class="subtitle-1">{{ $t("Query count reports") }}</v-card-title>
                            <div v-for="(queryReport, index) in (parsedPrivateConfigData.reportingquerycountreports || [])" :key="index" class="mt-4">
                              <v-card variant="outlined" class="pa-4">
                                <v-row>
                                  <v-col cols="12" md="4">
                                    <v-text-field
                                      :label="$t('Label')"
                                      v-model="queryReport.label"
                                    ></v-text-field>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <v-text-field
                                      :label="$t('FQ Solr query')"
                                      v-model="queryReport.fq"
                                    ></v-text-field>
                                  </v-col>
                                  <v-col cols="12" md="2">
                                    <v-checkbox
                                      :label="$t('Daily')"
                                      v-model="queryReport.daily"
                                    ></v-checkbox>
                                  </v-col>
                                </v-row>
                                <v-row>
                                  <v-col>
                                    <v-btn color="error" small @click="removeQueryReport(index)">{{ $t('Remove') }}</v-btn>
                                  </v-col>
                                </v-row>
                              </v-card>
                            </div>
                            <v-btn color="primary" small class="mt-4" @click="addQueryReport">{{ $t('Add query count report') }}</v-btn>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Define Solr queries to count in daily reports. If 'Daily' is checked, the report adds a tcreated filter for the previous completed calendar day in the server timezone.") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                    <v-window-item value="priv-apis" class="pa-8">
                      <v-container>
                        <v-card variant="outlined">
                          <v-card-title class="text-title-large font-weight-light text-white">{{ $t('Open Policy Finder') }}</v-card-title>
                          <v-card-text>
                            <v-row class="mt-4">
                              <v-col>
                                <v-text-field
                                  :label="$t('API URL')"
                                  v-model="parsedPrivateConfigData.openpolicyfinderurl"
                                />
                              </v-col>
                              <v-col cols="6" class="mt-6">{{ $t('Jisc Open Policy Finder retrieve endpoint.') }}</v-col>
                            </v-row>
                            <v-row>
                              <v-col>
                                <v-text-field
                                  :label="$t('API key')"
                                  v-model="parsedPrivateConfigData.openpolicyfinderapikey"
                                  type="password"
                                  name="open-policy-finder-api-key"
                                  autocomplete="new-password"
                                  data-1p-ignore
                                  data-bwignore="true"
                                  data-lpignore="true"
                                />
                              </v-col>
                              <v-col cols="6" class="mt-6">{{ $t('Sent to Open Policy Finder in the x-api-key request header.') }}</v-col>
                            </v-row>
                          </v-card-text>
                        </v-card>
                      </v-container>
                    </v-window-item>
                    <v-window-item value="priv-email" class="pa-8">
                      <v-container>
                        <v-card
                          v-for="emailTemplate in emailTemplateDefinitions.filter(template => !template.ir)"
                          :key="emailTemplate.key"
                          class="mb-6 email-template-card"
                          variant="outlined"
                        >
                          <v-card-title class="text-title-large font-weight-light text-white email-template-card__title">{{ $t(emailTemplate.title) }}</v-card-title>
                          <v-card-text>
                            <div
                              v-for="(entry, index) in (parsedPrivateConfigData[emailTemplate.key] || [])"
                              :key="emailTemplate.key + '-' + index"
                              class="mb-6"
                            >
                              <v-row>
                                <v-col cols="12" md="4">
                                  <v-text-field
                                    :label="$t('Language')"
                                    v-model="entry.language"
                                    hint="eng, deu, ita, ..."
                                    persistent-hint
                                  />
                                </v-col>
                                <v-col cols="12" md="8" class="d-flex align-center justify-end">
                                  <v-btn color="error" variant="text" @click="removeEmailTemplateEntry(emailTemplate.key, index)">{{ $t('Remove') }}</v-btn>
                                </v-col>
                              </v-row>
                              <v-text-field
                                v-if="emailTemplate.hasSubject"
                                :label="$t('Subject template')"
                                v-model="entry.subject"
                              />
                              <v-textarea :label="$t('HTML template')" v-model="entry.html" rows="8" />
                              <v-textarea
                                v-if="emailTemplate.hasText"
                                :label="$t('Text template')"
                                v-model="entry.text"
                                rows="6"
                              />
                            </div>
                            <v-btn color="primary" size="small" class="mb-4" @click="addEmailTemplateEntry(emailTemplate.key)">{{ $t('Add language') }}</v-btn>
                            <div>{{ $t(emailTemplate.hint) }}</div>
                          </v-card-text>
                        </v-card>
                      </v-container>
                    </v-window-item>

                    <v-window-item value="priv-ir" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("General") }}</v-card-title>
                      <v-card-text>
                        <v-row class="mt-4">
                          <v-col>
                            <v-text-field
                              :label="$t('Support email')"
                              v-model="parsedPrivateConfigData.iremail"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("From which address emails are sent, and to which adresses the admin email is sent. Multiple addresses can be divided by comma. First one will be sender.") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>

                <v-row>
                  <v-col>
                  <v-card variant="outlined">
                    <v-card-title class="text-title-large font-weight-light text-white">{{ $t("SMTP") }}</v-card-title>
                    <v-card-text>
                      <v-row class="mt-4">
                        <v-col>
                          <v-text-field
                            :label="$t('SMTP server')"
                            v-model="parsedPrivateConfigData.irsmtpserver"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("Used when institutional repository sends emails.") }}</v-col>
                      </v-row>
                      <v-row>
                        <v-col>
                          <v-text-field
                            :label="$t('SMTP port')"
                            v-model="parsedPrivateConfigData.irsmtpport"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("Used when institutional repository sends emails ") }}</v-col>
                      </v-row>
                      <v-row>
                        <v-col>
                          <v-text-field
                            :label="$t('SMTP user')"
                            v-model="parsedPrivateConfigData.irsmtpuser"
                            autocomplete="off"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("Used when institutional repository sends emails ") }}</v-col>
                      </v-row>
                      <v-row>
                        <v-col>
                          <v-text-field
                            :label="$t('SMTP password')"
                            v-model="parsedPrivateConfigData.irsmtppassword"
                            type="password"
                            name="ir-smtp-password"
                            autocomplete="new-password"
                            data-1p-ignore
                            data-bwignore="true"
                            data-lpignore="true"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("Used when institutional repository sends emails.") }}</v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                  </v-col>
                </v-row>

                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Bulk upload") }}</v-card-title>
                      <v-card-text>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('Upload count parameter')"
                              v-model="parsedPrivateConfigData.irbulkuploadlimitnr"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-4">{{ $t("Allow X number of uploads within X days.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('Days parameter')"
                              v-model="parsedPrivateConfigData.irbulkuploadlimitdays"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Allow X number of uploads within X days.") }}</v-col>
                        </v-row>
                        <v-row>
                          <v-col>
                            <v-text-field
                              :label="$t('Can do bulk upload')"
                              v-model="parsedPrivateConfigData.ircandobulkupload"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="6" class="mt-6">{{ $t("Comma separated list of accounts which can do bulk uploads.") }}</v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>

                <v-row>
                  <v-col>
                    <v-card variant="outlined">
                      <v-card-title class="text-title-large font-weight-light text-white">{{ $t('Email templates') }}</v-card-title>
                      <v-card-text>
                        <div
                          v-for="emailTemplate in emailTemplateDefinitions.filter(template => template.ir)"
                          :key="emailTemplate.key"
                          class="mb-6"
                        >
                          <h3 class="text-h6 mb-4">{{ $t(emailTemplate.title) }}</h3>
                          <div
                            v-for="(entry, index) in (parsedPrivateConfigData[emailTemplate.key] || [])"
                            :key="emailTemplate.key + '-' + index"
                            class="mb-6"
                          >
                            <v-row>
                              <v-col cols="12" md="4">
                                <v-text-field :label="$t('Language')" v-model="entry.language" hint="eng, deu, ita, ..." persistent-hint />
                              </v-col>
                              <v-col cols="12" md="8" class="d-flex align-center justify-end">
                                <v-btn color="error" variant="text" @click="removeEmailTemplateEntry(emailTemplate.key, index)">{{ $t('Remove') }}</v-btn>
                              </v-col>
                            </v-row>
                            <v-text-field v-if="emailTemplate.hasSubject" :label="$t('Subject template')" v-model="entry.subject" />
                            <v-textarea :label="$t('HTML template')" v-model="entry.html" rows="8" />
                          </div>
                          <v-btn color="primary" size="small" class="mb-4" @click="addEmailTemplateEntry(emailTemplate.key)">{{ $t('Add language') }}</v-btn>
                          <div>{{ $t(emailTemplate.hint) }}</div>
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>

                <v-row>
                  <v-col>
                  <v-card variant="outlined">
                    <v-card-title class="text-title-large font-weight-light text-white">{{ $t("Pure") }}</v-card-title>
                    <v-card-text>
                      <v-row class="mt-4">
                        <v-col>
                          <v-text-field
                            :label="$t('Pure endpoint')"
                            v-model="parsedPrivateConfigData.irpureurl"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("Endpoint for the integration with Pure. Eg https://my-pure-instance/ws/api") }}</v-col>
                      </v-row>
                      <v-row class="mt-4">
                        <v-col>
                          <v-text-field
                            :label="$t('Pure key')"
                            v-model="parsedPrivateConfigData.irpurekey"
                          ></v-text-field>
                        </v-col>
                        <v-col cols="6" class="mt-6">{{ $t("API key for integration with Pure.") }}</v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                  </v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                  </v-window>
                </v-col>
              </v-row>
            </v-card>
          </v-window-item>

          <v-window-item value="impexp">
            <v-card tile>
              <v-row no-gutters>
                <v-col>
                  <v-window v-model="activetabimpexp">
                    <v-window-item value="impexp-export" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-textarea 
                      :label="$t('Config as JSON')" 
                      v-model="configAsJSON">
                    </v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-6">{{ $t("This is the whole config. You can copy it to back it up or to use the Import tab to import it on another 'instance'. Don't forget to adapt API base URL.") }}</v-col>
                </v-row>
              </v-container>
                    </v-window-item>

                    <v-window-item value="impexp-import" class="pa-8">
              <v-container>
                <v-row>
                  <v-col>
                    <v-textarea 
                      :label="$t('Config as JSON')" 
                      v-model="configAsJSONToImport">
                    </v-textarea>
                  </v-col>
                  <v-col cols="3" class="mt-6">
                    <v-row>
                      <v-col>
                        {{ $t("Enter config here .") }}
                      </v-col>
                    </v-row>
                    <v-row>
                      <v-col>
                        <v-btn color="primary" variant="elevated" @click="importConfig()">Import</v-btn>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-container>
                    </v-window-item>
                  </v-window>
                </v-col>
              </v-row>
            </v-card>
          </v-window-item>
                  </v-window>
                </v-col>
              </v-row>
            </v-card>
          </v-window-item>
          <v-window-item value="users" class="pa-4">
            <AdminUsers />
          </v-window-item>
          <v-window-item value="termsofuse" class="pa-4">
            <AdminTermsOfUse />
          </v-window-item>
          <v-window-item value="manage">
            <v-container>
              <v-row>
                <v-col>
                  <v-row class="pl-2 mb-6 mt-4">
                    <ul>
                      <li><a href="/lam/">Local LDAP</a></li>
                      <li><a href="/dbgate/">DbGate</a></li>
                      <li><a href="/fcrepo/rest/">Fedora</a></li>
                      <li><a href="/solr/">Solr</a></li>
                      <li><a href="/grafana/">Grafana</a></li>
                      <li><a href="/api/openapi">API documentation</a></li>
                      <li><a href="https://phaidra.org/docs/overview/">Documentation</a></li>
                    </ul>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-window-item>
          <v-window-item value="stats">
            <v-container>
              <v-row>
                <v-col>
                  <v-row class="pl-2 mb-6 mt-4">
                    <PRepostat></PRepostat>
                  </v-row>
                </v-col>
              </v-row>
            </v-container>
          </v-window-item>
        </v-window>
      </v-main>
    </v-layout>
    <v-toolbar
      v-if="activetab === 'config'"
      class="config-save-toolbar px-4"
      color="surface"
      elevation="4"
      density="comfortable"
    >
      <v-spacer />
      <v-btn
        color="primary"
        variant="elevated"
        :loading="loading"
        @click="save()"
      >{{ $t('Save') }}</v-btn>
    </v-toolbar>
  </v-container>
</template>

<script setup>
import { usePageDocumentTitle } from '../mixins/config'

definePageMeta({
  middleware: ['auth', 'admin']
})
usePageDocumentTitle('Admin')
</script>

<script>
import { useRootStore } from '~/stores/root'
import FaviconMixin from '../mixins/favicon'
import PRepostat from '../components/Repostat.vue';
import AdminUsers from '../components/admin/AdminUsers.vue';
import AdminTermsOfUse from '../components/admin/AdminTermsOfUse.vue';
import { config } from "../mixins/config";
import { encodeUtf8ToBase64 } from '@/utils/encode-base64'

export default {
  mixins: [FaviconMixin, config],
  components: { PRepostat, AdminUsers, AdminTermsOfUse },
  computed: {
    configAsJSON: {
      get: function () {
        let publicConfig = { ...this.parsedPublicConfigData }
        delete publicConfig['_id']
        publicConfig.data_orgunits = this.data_orgunits
        publicConfig.data_vocabularies = this.data_vocabularies
        publicConfig.data_ot4rt = this.data_ot4rt
        publicConfig.data_i18n = this.data_i18n
        publicConfig.data_affiliations = this.data_affiliations

        let privateConfig = { ...this.parsedPrivateConfigData }
        delete privateConfig['_id']
        let config = {
          public: publicConfig,
          private: privateConfig
        }
        return JSON.stringify(config, null, 2)
      },
      set: function () { }
    }
  },
  data() {
    return {
      templateDialog: false,
      selectedTemplateId: null,
      jsonInput: "",
      parsedPublicConfigData: {},
      parsedPrivateConfigData: {
        authngateway: {
          clients: []
        }
      },
      data_orgunits: [],
      data_orgunits_text: '',
      data_vocabularies: {},
      data_vocabularies_text: '',
      data_ot4rt: {},
      data_ot4rt_text: '',
      data_i18n: {},
      data_i18n_text: '',
      data_facetqueries: [],
      data_facetqueries_text: '',
      data_affiliations: [],
      data_affiliations_text: '',
      loading: false,
      /** Vuetify 3: tab models are string values matching v-window-item values. */
      openAdminNavigation: ['config', 'config-public', 'config-private', 'config-impexp'],
      publicNavigationItems: [
        { title: 'General', value: 'pub-general' },
        { title: 'Functionality', value: 'pub-functionality' },
        { title: 'CMS', value: 'pub-cms' },
        { title: 'Datastructures', value: 'pub-data' },
        { title: 'IR', value: 'pub-ir' }
      ],
      privateNavigationItems: [
        { title: 'General', value: 'priv-general' },
        { title: 'Functionality', value: 'priv-functionality' },
        { title: 'APIs', value: 'priv-apis' },
        { title: 'Email templates', value: 'priv-email' },
        { title: 'IR', value: 'priv-ir' }
      ],
      irCmsTemplateFields: [
        { key: 'ircmsheader', label: 'Header' },
        { key: 'ircmsfooter', label: 'Footer' },
        { key: 'ircmsbanner', label: 'Banner' },
        { key: 'ircmshome', label: 'Homepage' },
        { key: 'ircmssubmitstart', label: 'Submit page step 1 / start' },
        { key: 'ircmssubmitterms', label: 'Submit page step 2 / terms of use' },
        { key: 'ircmscontact', label: 'Contact' },
        { key: 'ircmspolicy', label: 'Policy' },
        { key: 'ircmsimpressum', label: 'Impressum' },
        { key: 'ircmscredits', label: 'Credits' },
        { key: 'ircmsmetadatapolicy', label: 'Metadata policy' },
        { key: 'ircmsterms', label: 'Terms of use' }
      ],
      importExportNavigationItems: [
        { title: 'Export', value: 'impexp-export' },
        { title: 'Import', value: 'impexp-import' }
      ],
      activetabimpexp: 'impexp-export',
      activetab: 'config',
      activeConfigSection: 'public',
      activetab2: 'pub-general',
      activetabprivate: 'priv-general',
      configAsJSONToImport: '',
      reportSending: false,
      logLevelOptions: ['trace', 'debug', 'info', 'warn', 'error', 'fatal'],
      marcImportMappingOptions: [
        { title: 'univie-default', value: 'univie-default' },
        { title: 'vetmeduni-default', value: 'vetmeduni-default' }
      ],
      emailTemplateDefinitions: [
        {
          key: 'passwordresetemail',
          title: 'Password reset email',
          hint: 'Template Toolkit variables: [% reset_url %], [% username %], [% expires_minutes %]',
          hasSubject: true,
          hasText: true,
          legacy: { subject: 'passwordresetemailsubject', html: 'passwordresetemailhtml', text: 'passwordresetemailtext' }
        },
        {
          key: 'inactiveactivatedemail',
          title: 'Activation email',
          hint: 'Template Toolkit variables: [% pid %], [% title %], [% detail_url %], [% owner %], [% source %]',
          hasSubject: true,
          hasText: true,
          legacy: { subject: 'inactiveactivatedemailsubject', html: 'inactiveactivatedemailhtml', text: 'inactiveactivatedemailtext' }
        },
        {
          key: 'doirequestemail',
          title: 'DOI request email',
          hint: 'Template Toolkit variables: [% name %], [% pid %], [% email %], [% baseurl %]',
          hasSubject: true,
          hasText: true,
          legacy: { subject: 'doirequestemailsubject', html: 'doirequestemailhtml', text: 'doirequestemailtext' }
        },
        {
          key: 'reportingemailtemplates',
          title: 'Reporting email',
          hint: 'Template Toolkit variables include date, query_reports, and storage information.',
          hasSubject: true,
          hasText: true,
          legacy: { subject: 'reportingemailsubject', html: 'reportingemailhtml', text: 'reportingemailtext' }
        },
        {
          key: 'feedbackemail',
          title: 'Feedback email',
          hint: 'Template Toolkit variables: [% context %], [% firstname %], [% lastname %], [% email %], [% message %], [% user %]',
          hasSubject: true,
          hasText: true,
          legacy: { subject: 'feedbackemailsubject', html: 'feedbackemailhtml', text: 'feedbackemailtext' }
        },
        {
          key: 'irmdcheckemail',
          title: 'Metadata check email',
          hint: 'Template Toolkit variables: [% pid %], [% baseurl %]',
          hasSubject: true,
          hasText: false,
          legacy: null,
          ir: true
        },
        {
          key: 'irembargoendemail',
          title: 'Embargo end email',
          hint: 'Template Toolkit variables: [% pid %], [% baseurl %]',
          hasSubject: true,
          hasText: false,
          legacy: null,
          ir: true
        }
      ]
    };
  },
  methods: {
    addEmailTemplateEntry(key) {
      if (!Array.isArray(this.parsedPrivateConfigData[key])) {
        this.parsedPrivateConfigData[key] = []
      }
      this.parsedPrivateConfigData[key].push({ language: 'eng', subject: '', html: '', text: '' })
    },
    removeEmailTemplateEntry(key, index) {
      if (!Array.isArray(this.parsedPrivateConfigData[key])) return
      this.parsedPrivateConfigData[key].splice(index, 1)
    },
    normalizeEmailTemplates() {
      for (const def of this.emailTemplateDefinitions) {
        const current = this.parsedPrivateConfigData[def.key]
        if (Array.isArray(current)) {
          this.parsedPrivateConfigData[def.key] = current.map((entry) => ({
            language: entry?.language || 'eng',
            subject: entry?.subject || '',
            html: entry?.html || '',
            text: entry?.text || ''
          }))
        } else if (typeof current === 'string' && current.length) {
          this.parsedPrivateConfigData[def.key] = [{ language: 'eng', subject: '', html: current, text: '' }]
        } else if (def.legacy) {
          const subject = this.parsedPrivateConfigData[def.legacy.subject] || ''
          const html = this.parsedPrivateConfigData[def.legacy.html] || ''
          const text = this.parsedPrivateConfigData[def.legacy.text] || ''
          this.parsedPrivateConfigData[def.key] = (subject || html || text)
            ? [{ language: 'eng', subject, html, text }]
            : []
        } else {
          this.parsedPrivateConfigData[def.key] = []
        }
        if (def.legacy) {
          this.parsedPrivateConfigData[def.legacy.subject] = ''
          this.parsedPrivateConfigData[def.legacy.html] = ''
          this.parsedPrivateConfigData[def.legacy.text] = ''
        }
      }
    },
    selectConfigSection(section, model, value) {
      this.activetab = 'config'
      this.activeConfigSection = section
      this[model] = value
    },
    mergeInfoBannerMessage(message) {
      if (message) {
        this.$i18n.mergeLocaleMessage('eng', { 'Info banner message': message })
      }
    },
    sendReportNow: async function () {
      this.reportSending = true
      try {
        await this.$axios.request({
          method: 'POST',
          url: '/utils/send_daily_report',
          headers: {
            'X-XSRF-TOKEN': useRootStore().user.token
          }
        })
        useRootStore().setAlerts([{ type: 'success', msg: this.$t('Daily report sent successfully') }])
      } catch (error) {
        console.error(error)
      } finally {
        this.reportSending = false
      }
    },
    importConfig: async function () {
      this.loading = true
      try {
        let config = JSON.parse(this.configAsJSONToImport)

        var httpFormData = new FormData()
        httpFormData.append('public_config', JSON.stringify(config.public))
        await this.$axios.request({
          method: 'POST',
          url: '/config/public',
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-XSRF-TOKEN': useRootStore().user.token
          },
          data: httpFormData
        })

        // Remove any API field from config to prevent conflicts
        if (config.public?.api) {
          delete config.public.api
        }
        useRootStore().setInstanceConfig(config.public)

        var httpFormData = new FormData()
        httpFormData.append('private_config', JSON.stringify(config.private))
        await this.$axios.request({
          method: 'POST',
          url: '/config/private',
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-XSRF-TOKEN': useRootStore().user.token
          },
          data: httpFormData
        })
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },
    save: async function () {
      this.loading = true
      try {

        // public
        const instanceConfData = { ...this.parsedPublicConfigData }

        if (this.data_orgunits_text) {
          this.data_orgunits = JSON.parse(this.data_orgunits_text)
        }
        instanceConfData['data_orgunits'] = this.data_orgunits

        if (this.data_vocabularies_text) {
          this.data_vocabularies = JSON.parse(this.data_vocabularies_text)
        }
        instanceConfData['data_vocabularies'] = this.data_vocabularies

        if (this.data_ot4rt_text) {
          this.data_ot4rt = JSON.parse(this.data_ot4rt_text)
        }
        instanceConfData['data_ot4rt'] = this.data_ot4rt

        if (this.data_i18n_text && this.data_i18n_text.trim()) {
          this.data_i18n = JSON.parse(this.data_i18n_text)
        } else {
          this.data_i18n = {}
        }
        instanceConfData['data_i18n'] = this.data_i18n

        if (this.data_facetqueries_text) {
          this.data_facetqueries = JSON.parse(this.data_facetqueries_text)
        }
        instanceConfData['data_facetqueries'] = this.data_facetqueries

        if (this.data_affiliations_text) {
          this.data_affiliations = JSON.parse(this.data_affiliations_text)
        }
        instanceConfData['data_affiliations'] = this.data_affiliations

        instanceConfData['defaulttemplateid'] = this.selectedTemplateId

        var httpFormData = new FormData()
        httpFormData.append('public_config', JSON.stringify(instanceConfData))
        await this.$axios.request({
          method: 'POST',
          url: '/config/public',
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-XSRF-TOKEN': useRootStore().user.token
          },
          data: httpFormData
        })
        if (instanceConfData.faviconText) {
          const base64Svg = encodeUtf8ToBase64(instanceConfData.faviconText)
          this.updateFavicon(`data:image/svg+xml;base64,${base64Svg}`)
        }

        // Remove any API field from config to prevent conflicts
        if (instanceConfData?.api) {
          delete instanceConfData.api
        }
        useRootStore().setInstanceConfig(instanceConfData)
        this.mergeInfoBannerMessage(instanceConfData.infoBannerMessage)

        // private
        const privateConfData = { ...this.parsedPrivateConfigData }
        var httpFormData = new FormData()
        httpFormData.append('private_config', JSON.stringify(privateConfData))
        await this.$axios.request({
          method: 'POST',
          url: '/config/private',
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-XSRF-TOKEN': useRootStore().user.token
          },
          data: httpFormData
        })
        useRootStore().setAlerts([{ type: 'success', msg: this.$t('Configuration saved successfully') }])
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },
    reset: async function () {
      window.location.reload()
    },
    removeDefaultTemplate: async function () {
      this.onTemplateSelect("")
    },
    onTemplateSelect: async function (templateid) {
      this.selectedTemplateId = templateid
      this.templateDialog = false;
    },
    addQueryReport: function () {
      if (!this.parsedPrivateConfigData.reportingquerycountreports) {
        this.parsedPrivateConfigData.reportingquerycountreports = []
      }
      this.parsedPrivateConfigData.reportingquerycountreports.push({
        label: '',
        fq: '',
        daily: false
      })
    },
    removeQueryReport: function (index) {
      this.parsedPrivateConfigData.reportingquerycountreports.splice(index, 1)
    },
    addAuthnGatewayClient: function () {
      this.parsedPrivateConfigData.authngateway.clients.push({
        clientid: '',
        callbackurl: ''
      })
    },
    removeAuthnGatewayClient: function (index) {
      this.parsedPrivateConfigData.authngateway.clients.splice(index, 1)
    },
    getExistingAppSetting: async function () {
      this.loading = true
      let response = null;

      // public
      try {
        response = await this.$axios.get("/config/public?nocache=1");
      } catch (error) {
        console.error(error)
      }
      this.selectedTemplateId = response?.data?.public_config?.defaulttemplateid
      if (response?.data?.public_config) {
        this.parsedPublicConfigData = { ...response?.data?.public_config }
        if (!Array.isArray(this.parsedPublicConfigData.marcimportmappings) || !this.parsedPublicConfigData.marcimportmappings.length) {
          this.parsedPublicConfigData.marcimportmappings = ['univie-default']
        }

        // Remove any API field from config to prevent conflicts
        if (this.parsedPublicConfigData?.api) {
          delete this.parsedPublicConfigData.api
        }

        this.data_orgunits = response?.data?.public_config?.data_orgunits
        this.data_orgunits_text = JSON.stringify(this.data_orgunits, null, 2)

        this.data_vocabularies = response?.data?.public_config?.data_vocabularies
        this.data_vocabularies_text = JSON.stringify(this.data_vocabularies, null, 2)

        this.data_ot4rt = response?.data?.public_config?.data_ot4rt || {}
        this.data_ot4rt_text = JSON.stringify(this.data_ot4rt, null, 2)

        this.data_i18n = response?.data?.public_config?.data_i18n
        this.data_i18n_text = JSON.stringify(this.data_i18n, null, 2)

        this.data_facetqueries = response?.data?.public_config?.data_facetqueries
        this.data_facetqueries_text = JSON.stringify(this.data_facetqueries, null, 2)

        this.data_affiliations = response?.data?.public_config?.data_affiliations
        this.data_affiliations_text = JSON.stringify(this.data_affiliations, null, 2)
        this.mergeInfoBannerMessage(response?.data?.public_config?.infoBannerMessage)
      } else {
        if (useRootStore()?.instanceconfig) {
          this.parsedPublicConfigData = { ...useRootStore().instanceconfig }
        }
        if (!Array.isArray(this.parsedPublicConfigData.marcimportmappings) || !this.parsedPublicConfigData.marcimportmappings.length) {
          this.parsedPublicConfigData.marcimportmappings = ['univie-default']
        }
      }

      // private
      try {
        response = await this.$axios.get("/config/private?nocache=1", {
          headers: {
            "X-XSRF-TOKEN": useRootStore().user.token,
          },
        });
      } catch (error) {
        console.error(error)
      }

      if (response?.data?.private_config) {
        this.parsedPrivateConfigData = { ...response?.data?.private_config }
      }
      if (!this.parsedPrivateConfigData.authngateway || !Array.isArray(this.parsedPrivateConfigData.authngateway.clients)) {
        this.parsedPrivateConfigData.authngateway = { clients: [] }
      }
      if (!this.parsedPrivateConfigData.openpolicyfinderurl) {
        this.parsedPrivateConfigData.openpolicyfinderurl = 'https://api.openpolicyfinder.jisc.ac.uk/retrieve'
      }

      this.normalizeEmailTemplates()
      this.loading = false
    }
  },
  mounted() {
    this.getExistingAppSetting()
  },
}
</script>

<style scoped>
:deep(.v-card-title + .v-card-text) {
  padding-top: 24px;
}

.email-template-card__title {
  background-color: rgb(var(--v-theme-primary));
}

.admin-layout {
  min-height: max(800px, calc(100vh - 96px));
}

.config-save-toolbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}
</style>
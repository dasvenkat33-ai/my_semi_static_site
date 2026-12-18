import { onRequestDelete as __api_admin_media_js_onRequestDelete } from "C:\\retaj_site\\functions\\api\\admin\\media.js"
import { onRequestGet as __api_admin_media_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\admin\\media.js"
import { onRequestPost as __api_admin_media_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\admin\\media.js"
import { onRequestDelete as __api_admin_pages_js_onRequestDelete } from "C:\\retaj_site\\functions\\api\\admin\\pages.js"
import { onRequestGet as __api_admin_pages_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\admin\\pages.js"
import { onRequestPost as __api_admin_pages_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\admin\\pages.js"
import { onRequestPut as __api_admin_pages_js_onRequestPut } from "C:\\retaj_site\\functions\\api\\admin\\pages.js"
import { onRequestDelete as __api_admin_sections_js_onRequestDelete } from "C:\\retaj_site\\functions\\api\\admin\\sections.js"
import { onRequestGet as __api_admin_sections_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\admin\\sections.js"
import { onRequestPost as __api_admin_sections_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\admin\\sections.js"
import { onRequestPut as __api_admin_sections_js_onRequestPut } from "C:\\retaj_site\\functions\\api\\admin\\sections.js"
import { onRequestGet as __api_admin_settings_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\admin\\settings.js"
import { onRequestPost as __api_admin_settings_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\admin\\settings.js"
import { onRequestPut as __api_admin_settings_js_onRequestPut } from "C:\\retaj_site\\functions\\api\\admin\\settings.js"
import { onRequestPost as __api_auth_login_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\auth\\login.js"
import { onRequestPost as __api_auth_logout_js_onRequestPost } from "C:\\retaj_site\\functions\\api\\auth\\logout.js"
import { onRequestGet as __api_public_content_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\public\\content.js"
import { onRequestGet as __api_public_rates_js_onRequestGet } from "C:\\retaj_site\\functions\\api\\public\\rates.js"

export const routes = [
    {
      routePath: "/api/admin/media",
      mountPath: "/api/admin",
      method: "DELETE",
      middlewares: [],
      modules: [__api_admin_media_js_onRequestDelete],
    },
  {
      routePath: "/api/admin/media",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_media_js_onRequestGet],
    },
  {
      routePath: "/api/admin/media",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_media_js_onRequestPost],
    },
  {
      routePath: "/api/admin/pages",
      mountPath: "/api/admin",
      method: "DELETE",
      middlewares: [],
      modules: [__api_admin_pages_js_onRequestDelete],
    },
  {
      routePath: "/api/admin/pages",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_pages_js_onRequestGet],
    },
  {
      routePath: "/api/admin/pages",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_pages_js_onRequestPost],
    },
  {
      routePath: "/api/admin/pages",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_pages_js_onRequestPut],
    },
  {
      routePath: "/api/admin/sections",
      mountPath: "/api/admin",
      method: "DELETE",
      middlewares: [],
      modules: [__api_admin_sections_js_onRequestDelete],
    },
  {
      routePath: "/api/admin/sections",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_sections_js_onRequestGet],
    },
  {
      routePath: "/api/admin/sections",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_sections_js_onRequestPost],
    },
  {
      routePath: "/api/admin/sections",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_sections_js_onRequestPut],
    },
  {
      routePath: "/api/admin/settings",
      mountPath: "/api/admin",
      method: "GET",
      middlewares: [],
      modules: [__api_admin_settings_js_onRequestGet],
    },
  {
      routePath: "/api/admin/settings",
      mountPath: "/api/admin",
      method: "POST",
      middlewares: [],
      modules: [__api_admin_settings_js_onRequestPost],
    },
  {
      routePath: "/api/admin/settings",
      mountPath: "/api/admin",
      method: "PUT",
      middlewares: [],
      modules: [__api_admin_settings_js_onRequestPut],
    },
  {
      routePath: "/api/auth/login",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_login_js_onRequestPost],
    },
  {
      routePath: "/api/auth/logout",
      mountPath: "/api/auth",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_logout_js_onRequestPost],
    },
  {
      routePath: "/api/public/content",
      mountPath: "/api/public",
      method: "GET",
      middlewares: [],
      modules: [__api_public_content_js_onRequestGet],
    },
  {
      routePath: "/api/public/rates",
      mountPath: "/api/public",
      method: "GET",
      middlewares: [],
      modules: [__api_public_rates_js_onRequestGet],
    },
  ]
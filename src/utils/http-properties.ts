enum property {
  // --- Formato e Tamanho ---
  CONTENT_TYPE = "content-type",
  CONTENT_LENGTH = "content-length",
  ACCEPT = "accept",

  // --- Autenticação e Segurança ---
  AUTHORIZATION = "authorization",

  // --- Informações do Cliente ---
  USER_AGENT = "user-agent",
  HOST = "host",

  // --- CORS (Controle de Acesso entre Diferentes Origens) ---
  ACCESS_CONTROL_ALLOW_ORIGIN = "access-control-allow-origin",
  ACCESS_CONTROL_ALLOW_METHODS = "access-control-allow-methods",
  ACCESS_CONTROL_ALLOW_HEADERS = "access-control-allow-headers",
}
export default property;

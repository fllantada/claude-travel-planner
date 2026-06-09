---
name: sendgrid
description: Manda por email el PDF del plan de viaje (o cualquier adjunto) vía la API de SendGrid. Usar cuando el usuario pide mandame el plan por mail, envialo por email, mandame el PDF, send the plan.
---

# SendGrid — mandar el plan por email

Manda el PDF generado a los destinatarios configurados, vía la API v3 de SendGrid con `curl`. **Paso opcional**: el PDF es el entregable; el email es una comodidad.

## Setup (una vez)
1. Cuenta + API key de SendGrid: https://app.sendgrid.com/settings/api_keys
2. Verificá un *sender* (recomendado: autenticación de dominio, para que no caiga en spam): https://www.twilio.com/docs/sendgrid/ui/sending-email/sender-verification
3. Cargá los valores en `herramientas/.env` (gitignored):
   `SENDGRID_API_KEY`, `SENDGRID_FROM` (un remitente verificado), `EMAIL_TO`, y opcional `EMAIL_TO2`.

## Cargar credenciales
```bash
set -a; source herramientas/.env; set +a
echo "FROM: $SENDGRID_FROM"
echo "KEY len: ${#SENDGRID_API_KEY}"   # nunca imprimir la key completa
```

## Patrón A — mail con adjunto (el PDF)
```bash
set -a; source herramientas/.env; set +a
FILE="<viaje>/plan-<viaje>.pdf"
SUBJECT="<asunto corto, sin emojis>"
BODY_TEXT="<cuerpo plain text, 1-3 líneas>"
CATEGORY="travel-plan"
B64=$(base64 -i "$FILE" | tr -d '\n')
FNAME=$(basename "$FILE")

jq -nc \
  --arg to "$EMAIL_TO" --arg to2 "${EMAIL_TO2:-}" --arg from "$SENDGRID_FROM" \
  --arg subject "$SUBJECT" --arg text "$BODY_TEXT" \
  --arg b64 "$B64" --arg fname "$FNAME" --arg cat "$CATEGORY" \
  '{
    personalizations: [{to: ([{email: $to}] + (if ($to2 // "") == "" then [] else [{email: $to2}] end))}],
    from: {email: $from, name: "Travel Assistant"},
    reply_to: {email: $from},
    subject: $subject,
    content: [{type: "text/plain", value: $text}],
    attachments: [{content: $b64, type: "application/pdf", filename: $fname, disposition: "attachment"}],
    categories: [$cat]
  }' \
  | curl -s -X POST "https://api.sendgrid.com/v3/mail/send" \
      -H "Authorization: Bearer $SENDGRID_API_KEY" \
      -H "Content-Type: application/json" \
      --data-binary @- -w "\nHTTP: %{http_code}\n"
```
**Esperado:** `HTTP: 202`. Si definiste `EMAIL_TO2`, va a los dos.

## Reglas
- **Subject** corto, sin emojis, sin palabras tipo "GRATIS/OFERTA" (spam triggers).
- **Nunca** imprimir la API key completa (solo `${#SENDGRID_API_KEY}`).
- Adjuntos >10 MB: avisar antes.
- Manda solo a las direcciones del `.env`. Para otro destinatario, preguntar.
- El envío afecta la reputación del dominio → usar siempre el `SENDGRID_FROM` verificado, nada de campañas masivas.

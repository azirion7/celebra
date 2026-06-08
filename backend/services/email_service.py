import os
import resend
from dotenv import load_dotenv

load_dotenv()

resend.api_key = os.environ.get("RESEND_API_KEY")

def send_celebra_confirmation(
    creator_email: str,
    person_name: str,
    celebra_url: str,
    contributor_url: str
):
    """
    Envoie l'email de confirmation au créateur
    avec ses deux liens.
    """
    html = f"""
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto;
                background: #07112A; color: #F5EFE0; padding: 40px; border-radius: 16px;">

      <h1 style="color: #D4A535; text-align: center; letter-spacing: 3px;">
        ✨ CÉLÉBRA
      </h1>

      <p style="font-size: 16px; line-height: 1.6;">
        Ta Célébra pour <strong style="color: #D4A535;">{person_name}</strong>
        est prête ! 🎉
      </p>

      <div style="background: #132040; border-radius: 12px; padding: 20px; margin: 24px 0;">
        <p style="margin: 0 0 8px; color: #8DA0C0; font-size: 12px;">
          🔗 LIEN POUR {person_name.upper()}
        </p>
        <a href="{celebra_url}"
           style="color: #D4A535; font-size: 15px; word-break: break-all;">
          {celebra_url}
        </a>
      </div>

      <div style="background: #132040; border-radius: 12px; padding: 20px; margin: 24px 0;">
        <p style="margin: 0 0 8px; color: #8DA0C0; font-size: 12px;">
          👥 LIEN POUR LES CONTRIBUTEURS
        </p>
        <p style="margin: 0 0 8px; color: #F5EFE0; font-size: 13px;">
          Envoie ce lien à tes amis pour qu'ils ajoutent leurs messages.
        </p>
        <a href="{contributor_url}"
           style="color: #D4A535; font-size: 15px; word-break: break-all;">
          {contributor_url}
        </a>
      </div>

      <p style="color: #8DA0C0; font-size: 12px; text-align: center; margin-top: 32px;">
        CÉLÉBRA — Offre une expérience, pas juste un message.
      </p>
    </div>
    """

    resend.Emails.send({
        "from": "CÉLÉBRA <noreply@celebra.app>",
        "to": creator_email,
        "subject": f"✨ Ta Célébra pour {person_name} est prête !",
        "html": html
    })
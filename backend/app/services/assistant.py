"""Assistant du site : réponses par mots-clés, reprises du site d'origine.

Pour brancher un modèle de langage plus tard, il suffit de remplacer `answer()`
en gardant la même signature ; la route /api/chat n'a pas à changer.
"""
import re

_RULES: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"devis|prix|tarif|co[uû]t|budget", re.I),
     "Pour un devis, précisez votre type de projet (informatique, FinTech ou partenariat) via le "
     "formulaire de contact, WhatsApp (+226 70 26 46 70) ou par téléphone. L’équipe répond sous 24 h ouvrées."),
    (re.compile(r"t[ée]l[ée]phone|num[ée]ro|appel|joindre|contact|bureau|adresse|mail|whatsapp|ouagadougou|bamako", re.I),
     "Ouagadougou : +226 70 26 46 70 ou +226 76 24 52 72.\nBamako : +223 73 00 88 82.\n"
     "Vous pouvez aussi écrire sur WhatsApp au +226 70 26 46 70."),
    (re.compile(r"(vos|les|quelles?) applications|applications? par pays|confiance|\bclients?\b|minist[èe]re|d[ée]fense|dabaly|boutik|kriolu|ilha|e-?admin|identigb|bissau", re.I),
     "Au Burkina Faso, SDS a fourni des équipements informatiques au Ministère de la Guerre et de la Défense "
     "patriotique. Applications conçues par SDS : en Côte d’Ivoire, Dabaly Express (livraison) et Ivoire Boutik (e-commerce) ; "
     "au Cap-Vert, KrioluPay (paiement digital) et IlhaMarket (e-commerce) ; en Guinée-Bissau, e-Admin GB "
     "(services administratifs), IdentiGB (identité numérique) et BissauMarket (commerce en ligne)."),
    (re.compile(r"projet|r[ée]alisation|portfolio|r[ée]f[ée]rence|diaspora|consulaire|mission|mobilit", re.I),
     "Le portefeuille comprend une plateforme de paiement numérique, la gestion des missions administratives, "
     "une plateforme consulaire et diplomatique, e-diaspora, une plateforme de mobilité et AfriPub AI. Les projets "
     "sont confidentiels : fiches, état d’avancement et références sont communiqués sur demande."),
    (re.compile(r"fintech|paiement|mobile money|qr|portefeuille|banque|devise|kyc|fraude", re.I),
     "SDS FinTech couvre les paiements (QR Code, carte, mobile), les portefeuilles électroniques, l’intégration "
     "Mobile Money et banques par API, le multidevises (FCFA, Euro, USD, Yuan) et KYC/KYB, AML/CFT, anti-fraude. "
     "Les activités réglementées suivent les autorisations applicables, directement ou via des partenaires agréés."),
    (re.compile(r"cloud|s[ée]curit|data|intelligence|g[ée]n[ée]rative|logiciel|application|d[ée]velopp|technolog|devops|api", re.I),
     "SDS Technologies propose conseil et audit, développement web, mobile, SaaS et API, cloud et DevOps "
     "(Docker, Kubernetes, CI/CD), cybersécurité, data, BI et IA générative, ainsi que maintenance et support."),
    (re.compile(r"[ée]quipe|direction|directeur|dirigeant|ing[ée]nieur|cdo|qui ", re.I),
     "SDS compte 20 ingénieurs, chacun avec une spécialité. La direction : Bandé Hamadoum Yidi Gani (Directeur Exécutif), "
     "Adama Coulibaly (Directeur Général), Sikirou Cherif (Directeur Technique), "
     "Idie Ammine Ouedraogo (Chief Technology Officer, CTO), Darame Bassekou (Chef Digital, CDO), Malick Traoré (Responsable des contrats et partenariats), "
     "Warda Mounezero (Lead Software Engineer) et Moussa Dembele (Architecte Logiciel)."),
    (re.compile(r"m[ée]thode|[ée]tape|d[ée]marche|comment travaill", re.I),
     "Cinq étapes, validées avec l’institution : cadrage, conception, développement, déploiement, exploitation."),
    (re.compile(r"pays|international|afrique|ivoire|cap-vert|comores|mozambique|niger|guin[ée]e|mali|burkina", re.I),
     "SDS est implantée au Burkina Faso (Ouagadougou) et au Mali (Bamako). Zones d’intervention : "
     "Côte d’Ivoire, Niger, Cap-Vert, Guinée-Bissau, Comores et Mozambique."),
    (re.compile(r"service|expertise|offre|propos|faites|domaine|division|sds", re.I),
     "SDS a deux divisions : SDS Technologies (conseil, développement, cloud, cybersécurité, data et IA) et "
     "SDS FinTech (paiements, portefeuilles, Mobile Money, multidevises, conformité). Elle sert les "
     "administrations, banques, entreprises et organisations."),
]

DEFAULT_REPLY = (
    "Je n’ai pas cette information. L’équipe vous répond directement : "
    "WhatsApp ou téléphone au +226 70 26 46 70."
)


def answer(question: str) -> str:
    for pattern, reply in _RULES:
        if pattern.search(question):
            return reply
    return DEFAULT_REPLY

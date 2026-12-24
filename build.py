#!/usr/bin/env python3
"""Génère les pages du site dans site/ (français) et site/en/ (anglais).

Modifier les textes ci-dessous puis lancer : python3 build.py
"""
from html import escape
from pathlib import Path

# Coordonnées affichées sur le site et destinataire des demandes de réservation.
CONTACT_EMAIL = "adrien.champredonde@gmail.com"  # adresse de test
CONTACT_PHONE = "+33 6 45 36 26 08"
# Passer à True une fois le site complet, pour qu'il apparaisse dans Google.
INDEXABLE = False

OUT = Path(__file__).parent / "site"
BRAND = "Champ'hêtre en Aubrac"

NAV = [
    ("index", "Accueil", "Home"),
    ("gite", "Le gîte (10 pers.)", "The house (10)"),
    ("ferme", "À la ferme (2 pers.)", "On the farm (2)"),
    ("decouvrir", "Découvrir l'Aubrac", "Discover Aubrac"),
    ("reserver", "Réserver", "Book"),
]

CREDITS = {
    "aubrac-plateau": ("Pline", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/",
                       "https://commons.wikimedia.org/wiki/File:Plateau-de-l%27Aubrac-pres-de-Rieutort-DSC_0751.jpg"),
    "aubrac-buron": ("Wikimedia Commons", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/",
                     "https://commons.wikimedia.org/wiki/File:Aubrac,_cows_near_a_buron.jpg"),
    "aubrac-cascade": ("Rémih", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/",
                       "https://commons.wikimedia.org/wiki/File:Cascade_du_D%C3%A9roc.jpg"),
    "aubrac-lac": ("Krzysztof Golik", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/",
                   "https://commons.wikimedia.org/wiki/File:Lac_de_Saint-And%C3%A9ol_02.jpg"),
    "aubrac-hiver": ("Jmp48", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/",
                     "https://commons.wikimedia.org/wiki/File:Route_des_lacs.jpg"),
}


def pages(lang):
    def t(fr, en):
        return fr if lang == "fr" else en

    root = "" if lang == "fr" else "../"

    def img(name, alt, thumb=True, lazy=True):
        folder = "img/thumb" if thumb else "img"
        loading = ' loading="lazy"' if lazy else ""
        return f'<img src="{root}{folder}/{name}.jpg" alt="{escape(alt)}"{loading}>'

    def credit(name):
        if name not in CREDITS:
            return ""
        author, licence, licence_url, source = CREDITS[name]
        return (f'<small class="credit">Photo : <a href="{source}">{author}</a>, '
                f'<a href="{licence_url}">{licence}</a></small>')

    def gallery(photos):
        items = "".join(
            f'<a href="{root}img/{n}.jpg" data-caption="{escape(c)}">{img(n, c)}<span>{escape(c)}</span></a>'
            for n, c in photos)
        return f'<div class="gallery">{items}</div>'

    def bullets(items):
        return '<ul class="features">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"

    def hero(photo, title, text, button=None):
        cta = f'<a class="button" href="{button[1]}">{button[0]}</a>' if button else ""
        return (f'<section class="hero">{img(photo, title, thumb=False, lazy=False)}'
                f'<div><h1>{title}</h1><p>{text}</p>{cta}</div>{credit(photo)}</section>')

    def card(photo, title, text, href, label):
        return (f'<article class="card">{img(photo, title)}<div><h3>{title}</h3><p>{text}</p>'
                f'<a class="button" href="{href}">{label}</a></div></article>')

    book = t("Demander une réservation", "Request a booking")
    price = t("<h2>Tarifs et disponibilités</h2><p>Indiquez-nous vos dates : nous vous répondons avec "
              "la disponibilité, le prix et les conditions, sans engagement de votre part.</p>",
              "<h2>Rates and availability</h2><p>Send us your dates: we will reply with availability, "
              "price and terms, with no commitment on your side.</p>")

    home = (
        hero("aubrac-plateau", t("Vos vacances à Nasbinals, au cœur de l'Aubrac",
                                 "Your holidays in Nasbinals, in the heart of Aubrac"),
             t("Deux hébergements, réservés directement auprès de vos hôtes.",
               "Two places to stay, booked directly with your hosts."), (book, "reserver.html"))
        + '<section><h2>' + t("Nos deux locations", "Our two rentals") + '</h2><div class="cards">'
        + card("gite-facade", "Gîte Champ'hêtre",
               t("Maison de pierre au village : 10 personnes, 4 chambres. Commerces à pied.",
                 "Stone house in the village: sleeps 10, 4 bedrooms. Shops within walking distance."),
               "gite.html", t("Voir le gîte", "See the house"))
        + card("ferme-maison", t("Le gîte à la ferme", "The farm flat"),
               t("Au calme sur notre exploitation, à 4 km de Nasbinals : 2 personnes, de plain-pied.",
                 "Peaceful, on our farm 4 km from Nasbinals: sleeps 2, all on one level."),
               "ferme.html", t("Voir le logement", "See the flat"))
        + '</div></section><section><h2>' + t("Réserver en direct", "Book direct") + '</h2><p>'
        + t("Vous échangez directement avec nous : envoyez vos dates, nous vous répondons personnellement "
            "et préparons ensemble votre séjour.",
            "You deal with us directly: send your dates, we reply personally and plan your stay together.")
        + "</p></section>"
    )

    gite = (
        hero("gite-facade", "Gîte Champ'hêtre",
             t("Nasbinals · 10 voyageurs · 4 chambres · 8 lits · 2,5 salles de bain",
               "Nasbinals · 10 guests · 4 bedrooms · 8 beds · 2.5 bathrooms"),
             (book, "reserver.html?logement=gite"))
        + "<section><p class=\"lead\">"
        + t("Un gîte de caractère rénové avec des matériaux du pays, chaleureux et décoré avec soin. "
            "Idéal pour se retrouver en famille ou entre amis, avec de nombreux départs de randonnée.",
            "A characterful house renovated with local materials, warm and carefully decorated. "
            "Ideal for family or friends, with many walking trails nearby.")
        + '</p><p class="rating">★ 5/5 · '
        + t("52 avis de voyageurs sur Airbnb (décembre 2026)", "52 guest reviews on Airbnb (December 2026)")
        + "</p></section><section><h2>" + t("Photos", "Photos") + "</h2>"
        + gallery([
            ("gite-salon", t("Le salon et son poêle", "Living room with stove")),
            ("gite-salle-a-manger", t("La salle à manger", "Dining room")),
            ("gite-cuisine", t("La cuisine", "Kitchen")),
            ("gite-sejour", t("Du salon à la cuisine", "From living room to kitchen")),
            ("gite-table", t("La grande table", "The long table")),
            ("gite-chambre-automne", t("Chambre « Un soir d'automne »", "“Autumn evening” bedroom")),
            ("gite-chambre-automne-2", t("Lit double", "Double bed")),
            ("gite-salle-d-eau", t("Salle d'eau attenante", "En-suite shower room")),
            ("gite-chambre-jumeaux", t("Chambre à deux lits", "Twin bedroom")),
            ("gite-chambre-mezzanine", t("Grande chambre avec mezzanine", "Large bedroom with mezzanine")),
            ("gite-chambre-mezzanine-2", t("Lit double et lit simple", "Double and single bed")),
            ("gite-mezzanine", t("La mezzanine", "Mezzanine")),
            ("gite-chambre-rose", t("La chambre rose", "Pink bedroom")),
            ("gite-terrasse", t("L'abri extérieur", "Covered outdoor seating")),
            ("gite-vue", t("Vue depuis le gîte, en hiver", "Winter view from the house")),
        ])
        + "</section><section><h2>" + t("Équipements", "Amenities") + "</h2>"
        + bullets([
            t("Cuisine équipée", "Fitted kitchen"), t("Appareil à raclette (8 personnes)", "Raclette machine (8 people)"),
            "Wi-Fi", t("Télévision", "TV"), t("Lave-linge et sèche-linge", "Washer and dryer"),
            t("Jardin et patio", "Garden and patio"), t("Stationnement gratuit sur place", "Free on-site parking"),
            t("Animaux acceptés", "Pets welcome"), t("Table de ping-pong, baby-foot", "Table tennis, table football"),
            t("Lego et jeux de société", "Lego and board games"),
            t("Lit parapluie, chaise haute, baignoire bébé", "Travel cot, high chair, baby bath"),
        ])
        + "</section><section>" + price
        + f'<a class="button" href="reserver.html?logement=gite">{book}</a></section>'
    )

    ferme = (
        hero("ferme-maison", t("Le gîte à la ferme", "The farm flat"),
             t("À 1200 m d'altitude, à 4 km de Nasbinals · 2 voyageurs · lit double 160",
               "1,200 m above sea level, 4 km from Nasbinals · 2 guests · 160 cm double bed"),
             (book, "reserver.html?logement=ferme"))
        + "<section><p class=\"lead\">"
        + t("Au cœur de notre exploitation, un deux-pièces indépendant de plain-pied : une chambre, "
            "une salle d'eau, un coin cuisine, un salon et une terrasse privée. "
            "Le linge de lit et de toilette est fourni.",
            "In the heart of our farm, a self-contained two-room flat on one level: bedroom, shower room, "
            "kitchenette, sitting area and private terrace. Bed linen and towels are provided.")
        + f'</p><p class="rating">★ {t("4,97", "4.97")}/5 · '
        + t("152 avis de voyageurs sur Airbnb (décembre 2026)", "152 guest reviews on Airbnb (December 2026)")
        + "</p></section><section><h2>Photos</h2>"
        + gallery([
            ("ferme-chambre", t("La chambre", "Bedroom")),
            ("ferme-salon", t("Le salon et le coin cuisine", "Sitting area and kitchenette")),
            ("ferme-salle-d-eau", t("La salle d'eau", "Shower room")),
            ("ferme-maison", t("La maison et son jardin", "House and garden")),
            ("ferme-vue-aerienne", t("La ferme vue du ciel", "The farm from above")),
            ("ferme-cascade", t("La cascade du Déroc vue du ciel", "Déroc waterfall from above")),
        ])
        + "</section><section><h2>" + t("Équipements", "Amenities") + "</h2>"
        + bullets([
            t("Entrée indépendante", "Private entrance"), t("Coin cuisine", "Kitchenette"), "Wi-Fi",
            t("Télévision", "TV"), t("Lave-linge", "Washing machine"), t("Sèche-cheveux", "Hair dryer"),
            t("Jardin et chaises longues", "Garden and deckchairs"),
            t("Stationnement gratuit sur place", "Free on-site parking"), t("Animaux acceptés", "Pets welcome"),
        ])
        + "</section><section>" + price
        + f'<a class="button" href="reserver.html?logement=ferme">{book}</a></section>'
    )

    discover = (
        hero("aubrac-buron", t("Découvrir l'Aubrac", "Discover Aubrac"),
             t("Grands espaces, vaches Aubrac, lacs et burons.", "Wide open spaces, Aubrac cattle, lakes and shepherds' huts."))
        + '<section><div class="cards">'
        + "".join(
            f'<article class="card">{img(p, h)}<div><h3>{h}</h3><p>{x}</p>{credit(p)}</div></article>'
            for p, h, x in [
                ("aubrac-cascade", t("La cascade du Déroc", "Déroc waterfall"),
                 t("Une chute d'eau au milieu des orgues de basalte, tout près de Nasbinals.",
                   "A waterfall among basalt columns, very close to Nasbinals.")),
                ("aubrac-lac", t("Les lacs de l'Aubrac", "The Aubrac lakes"),
                 t("Saint-Andéol, Souveyrols, Salhiens : des lacs naturels posés sur le plateau.",
                   "Saint-Andéol, Souveyrols, Salhiens: natural lakes set on the plateau.")),
                ("aubrac-hiver", t("L'hiver sur le plateau", "Winter on the plateau"),
                 t("Raquettes et ski de fond lorsque la neige est là.",
                   "Snowshoeing and cross-country skiing when there is snow.")),
            ])
        + "</div></section><section><h2>" + t("À faire aussi", "More to do") + "</h2>"
        + bullets([
            t("Randonner sur les GR, dont le GR65 vers Saint-Jacques-de-Compostelle",
              "Walk the long-distance trails, including the GR65 to Santiago de Compostela"),
            t("Visiter l'église romane de Nasbinals", "Visit the Romanesque church of Nasbinals"),
            t("Déguster un aligot dans un buron", "Taste aligot in a buron (traditional shepherds' hut)"),
            t("Goûter la viande d'Aubrac, la charcuterie et le pain du village",
              "Enjoy Aubrac beef, local cured meats and village bread"),
        ])
        + "</section>"
    )

    def field(label, control):
        return f"<label>{label}{control}</label>"

    direct = ""
    if CONTACT_PHONE:
        direct += f'<p>{t("Par téléphone", "By phone")} : <a href="tel:{CONTACT_PHONE.replace(" ", "")}">{CONTACT_PHONE}</a></p>'
    if CONTACT_EMAIL:
        direct += f'<p>{t("Par e-mail", "By email")} : <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a></p>'

    if CONTACT_EMAIL:
        form = (
            f'<form id="booking" action="https://formsubmit.co/{CONTACT_EMAIL}" method="post" '
            f'data-ajax="https://formsubmit.co/ajax/{CONTACT_EMAIL}" '
            f'data-sending="{escape(t("Envoi en cours, merci de patienter…", "Sending, please wait…"))}" '
            f'data-ok="{escape(t("Merci ! Votre demande est envoyée, nous vous répondons rapidement. La réservation sera confirmée après notre accord.", "Thank you! Your request has been sent and we will reply soon. The booking is confirmed only once we accept it."))}" '
            f'data-error="{escape(t("L’envoi a échoué. Merci de nous écrire ou de nous appeler directement.", "Sending failed. Please email or call us directly."))}" '
            f'data-capacity="{escape(t("Ce logement accueille au maximum {n} personnes.", "This rental sleeps {n} people at most."))}">'
            '<input type="hidden" name="_subject" value="Demande de réservation (site)">'
            '<input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off">'
            + field(t("Logement", "Rental"),
                    f'<select name="logement" required><option value="gite" data-max="10">Gîte Champ\'hêtre (10)</option>'
                    f'<option value="ferme" data-max="2">{t("Gîte à la ferme", "Farm flat")} (2)</option></select>')
            + field(t("Arrivée", "Check-in"), '<input type="date" name="arrivee" required>')
            + field(t("Départ", "Check-out"), '<input type="date" name="depart" required>')
            + field(t("Adultes", "Adults"), '<input type="number" name="adultes" min="1" max="10" value="2" required>')
            + field(t("Enfants", "Children"), '<input type="number" name="enfants" min="0" max="9" value="0">')
            + field(t("Nom et prénom", "Full name"), '<input name="nom" autocomplete="name" required>')
            + field("E-mail", '<input type="email" name="email" autocomplete="email" required>')
            + field(t("Téléphone", "Phone"), '<input type="tel" name="telephone" autocomplete="tel">')
            + field(t("Message (animaux, horaires, questions…)", "Message (pets, arrival time, questions…)"),
                    '<textarea name="message" rows="4"></textarea>')
            + '<p class="note">' + t('Vos informations servent uniquement à répondre à votre demande. <a href="mentions.html">En savoir plus</a>.',
                                     'Your details are only used to answer your request. <a href="mentions.html">Learn more</a>.')
            + f'</p><button class="button">{t("Envoyer la demande", "Send request")}</button>'
            '<p id="status" role="status"></p></form>'
        )
    else:
        form = "<p class=\"lead\">" + t("Le formulaire de réservation sera bientôt ouvert.",
                                        "The booking form will open soon.") + "</p>"

    booking = (
        '<section class="narrow"><h1>' + book + "</h1><p>"
        + t("Aucun paiement en ligne : nous vous répondons avec le prix et les conditions, "
            "puis vous décidez.",
            "No online payment: we reply with the price and terms, then you decide.")
        + "</p>" + form + direct + "</section>"
    )

    photo_credits = "".join(
        f'<li><a href="{src}">{author}</a> — <a href="{url}">{licence}</a></li>'
        for author, licence, url, src in CREDITS.values())
    legal = (
        '<section class="narrow"><h1>' + t("Mentions légales et confidentialité", "Legal notice and privacy")
        + "</h1><h2>" + t("Éditeur", "Publisher") + "</h2><p>"
        + t("Coryne, loueuse des deux hébergements à Nasbinals (Lozère).",
            "Coryne, owner of both rentals in Nasbinals (Lozère, France).")
        + "</p><h2>" + t("Hébergeur", "Host") + "</h2><p>GitHub, Inc., 88 Colin P. Kelly Jr. Street, "
        "San Francisco, CA 94107, USA (GitHub Pages)</p><h2>"
        + t("Données personnelles", "Personal data") + "</h2><p>"
        + t("Les informations saisies dans le formulaire de réservation sont transmises par e-mail à "
            "l'éditeur au moyen du service FormSubmit, et servent uniquement à traiter votre demande. "
            "Vous pouvez demander leur consultation, leur correction ou leur suppression en nous écrivant. "
            "Ce site ne dépose pas de cookies et n'utilise pas d'outil de mesure d'audience. "
            "L'hébergeur peut enregistrer des données techniques de connexion.",
            "Details entered in the booking form are emailed to the publisher through the FormSubmit service "
            "and are only used to handle your request. You may ask to see, correct or delete them by "
            "writing to us. This site sets no cookies and uses no analytics. The host may log technical "
            "connection data.")
        + "</p><h2>" + t("Crédits photos", "Photo credits") + "</h2><p>"
        + t("Photos des logements : les propriétaires. Paysages (redimensionnés), via Wikimedia Commons :",
            "Rental photos: the owners. Landscapes (resized), via Wikimedia Commons:")
        + f"</p><ul>{photo_credits}</ul></section>"
    )

    return {
        "index": (t("Gîtes à Nasbinals", "Holiday rentals in Nasbinals"), home),
        "gite": ("Gîte Champ'hêtre", gite),
        "ferme": (t("Le gîte à la ferme", "The farm flat"), ferme),
        "decouvrir": (t("Découvrir l'Aubrac", "Discover Aubrac"), discover),
        "reserver": (book, booking),
        "mentions": (t("Mentions légales", "Legal notice"), legal),
    }


def render(lang, slug, title, body):
    root = "" if lang == "fr" else "../"
    other = f"en/{slug}.html" if lang == "fr" else f"../{slug}.html"
    links = "".join(
        f'<a href="{s}.html"{" aria-current=page" if s == slug else ""}>{fr if lang == "fr" else en}</a>'
        for s, fr, en in NAV)
    robots = "" if INDEXABLE else '<meta name="robots" content="noindex">'
    description = ("Deux locations de vacances à Nasbinals, sur l'Aubrac, en réservation directe."
                   if lang == "fr" else
                   "Two holiday rentals in Nasbinals, on the Aubrac plateau, booked directly.")
    legal = "Mentions légales et confidentialité" if lang == "fr" else "Legal notice and privacy"
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {BRAND}</title>
<meta name="description" content="{description}">
{robots}
<link rel="stylesheet" href="{root}style.css">
<script src="{root}script.js" defer></script>
</head>
<body>
<header><a class="brand" href="index.html">{BRAND}</a><nav>{links}<a class="lang" href="{other}" hreflang="{'en' if lang == 'fr' else 'fr'}">{'English' if lang == 'fr' else 'Français'}</a></nav></header>
<main>{body}</main>
<footer><p>{BRAND} · Nasbinals, Lozère</p><p><a href="mentions.html">{legal}</a></p></footer>
</body>
</html>
"""


def main():
    for lang, folder in (("fr", OUT), ("en", OUT / "en")):
        folder.mkdir(parents=True, exist_ok=True)
        for slug, (title, body) in pages(lang).items():
            (folder / f"{slug}.html").write_text(render(lang, slug, title, body), encoding="utf-8")
    (OUT / ".nojekyll").touch()


if __name__ == "__main__":
    main()

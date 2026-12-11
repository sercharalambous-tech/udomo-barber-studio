#!/usr/bin/env bash
# Regenerates every page from _parts/.  Run it after editing the shared
# header, footer or any page body:   bash build.sh
set -e
cd "$(dirname "$0")"

build () {
  file="$1"; page="$2"; title="$3"; desc="$4"; ogimg="$5"; extra="$6"
  { awk -v page="$page" -v title="$title" -v desc="$desc" -v canon="$file" -v ogimg="$ogimg" '
      { gsub(/__PAGE__/,page); gsub(/__TITLE__/,title); gsub(/__DESC__/,desc);
        gsub(/__CANON__/,canon); gsub(/__OGIMG__/,ogimg); print }' _parts/head.html
    cat _parts/chrome.html
    cat "_parts/body-$page.html"
    awk -v extra="$extra" '
      /<script src="assets\/js\/main.js"><\/script>/ { print;
        if (extra != "") print "<script src=\"assets/js/" extra "\"></script>"; next } { print }' _parts/foot.html
  } > "$file"
  # awk treats & in a replacement as the match; put real ampersands back
  sed -i 's/__TITLE__amp;/\&amp;/g' "$file"
  echo "built $file"
}

build services.html svcs "Services &amp; prices — UDOMO Barber Studio Paphos" "Haircuts, scissor cuts, beard trimming, shaves, colour and face care. Full euro price list for our Paphos barbershop." "assets/img/venue/venue-1.jpg" ""
build team.html     team "Our barbers — UDOMO Barber Studio Paphos" "Agapios, Christos and Nikos. Three barbers, every one of them rated 5.0. Book the chair you want." "assets/img/work/w08.jpg" ""
build gallery.html  gal  "Gallery — haircuts and fades in Paphos — UDOMO" "Real cuts from the UDOMO floor: skin fades, textured crops, beard work and grey blending." "assets/img/work/w09.jpg" ""
build academy.html  acad "Barber Academy &amp; chair rental — UDOMO Paphos" "Learn barbering on a working floor in Paphos. Foundation, fade mastery and razor courses. Chair rental available." "assets/img/work/w01.jpg" ""
build about.html    ab   "Our story — UDOMO Barber Studio, Paphos since 2020" "How a one-room shop on Hellados Avenue became the 5.0-rated barber studio and academy of Paphos." "assets/img/venue/venue-4.jpg" ""
build booking.html  bk   "Book a barber in Paphos — UDOMO Barber Studio" "Book your chair at UDOMO Paphos in under a minute. Pick your service, your barber and your time." "assets/img/venue/venue-2.jpg" ""
build contact.html  ct   "Contact &amp; opening hours — UDOMO Barber Studio Paphos" "Hellados Avenue 75, Shop 2, Paphos. Open Tuesday to Saturday, 08:30-19:00. Call +357 96 615 036." "assets/img/venue/venue-3.jpg" "contact.js"
build 404.html      e4   "Page not found — UDOMO Barber Studio" "That link is wrong or the page has moved. The haircut is still available." "assets/img/venue/venue-3.jpg" ""
build index.html   home "UDOMO Barber Studio &amp; Barber Academy — Paphos" "Paphos barbershop rated 5.0 from 141 reviews. Haircuts from €16, beard trims from €10. Hellados Avenue 75. Book online in a minute." "assets/img/venue/venue-2.jpg" ""
echo done

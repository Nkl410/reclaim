import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Mentions légales · Reclaim",
};

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-[#3fa9f5]/15 px-1.5 py-0.5 text-[#8ecdfb]">{children}</span>;
}

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales" updated="8 août 2026">
      <section>
        <h2>1. Éditeur du site</h2>
        <p>
          Raison sociale : <Todo>[À compléter]</Todo>
          <br />
          Forme juridique : <Todo>[À compléter]</Todo>
          <br />
          Capital social : <Todo>[À compléter]</Todo>
          <br />
          Siège social : <Todo>[Adresse à compléter]</Todo>
          <br />
          SIRET : <Todo>[À compléter]</Todo>
          <br />
          RCS : <Todo>[À compléter]</Todo>
          <br />
          Directeur de la publication : <Todo>[Nom à compléter]</Todo>
          <br />
          Contact : <Todo>[email de contact]</Todo>
        </p>
      </section>

      <section>
        <h2>2. Hébergement</h2>
        <p>
          Ce site est hébergé par <Todo>[Nom de l&apos;hébergeur]</Todo>, <Todo>[adresse de l&apos;hébergeur]</Todo>.
        </p>
      </section>

      <section>
        <h2>3. Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, illustrations, logo, structure) est la
          propriété exclusive de Reclaim, sauf mention contraire. Toute reproduction, représentation, modification
          ou exploitation de tout ou partie de ces contenus, sans autorisation préalable, est interdite.
        </p>
      </section>

      <section>
        <h2>4. Limitation de responsabilité</h2>
        <p>
          Reclaim s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées sur ce site, mais ne
          saurait être tenue responsable des erreurs, omissions ou de l&apos;indisponibilité temporaire du site.
        </p>
      </section>

      <section>
        <h2>5. Droit applicable</h2>
        <p>Les présentes mentions légales sont soumises au droit français.</p>
      </section>
    </LegalPage>
  );
}

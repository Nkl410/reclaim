import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Politique de confidentialité · Reclaim",
};

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-[#3fa9f5]/15 px-1.5 py-0.5 text-[#8ecdfb]">{children}</span>;
}

export default function PolitiqueConfidentialite() {
  return (
    <LegalPage title="Politique de confidentialité" updated="8 août 2026">
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>
          Le présent site est édité par <Todo>[Raison sociale de Reclaim]</Todo>, responsable du traitement des
          données à caractère personnel collectées via ce site. Pour toute question relative à vos données, vous
          pouvez nous contacter à l&apos;adresse <Todo>[email de contact]</Todo>.
        </p>
      </section>

      <section>
        <h2>2. Données collectées</h2>
        <p>Lorsque vous utilisez le formulaire de contact ou le diagnostic d&apos;automatisation, nous collectons :</p>
        <ul>
          <li>Votre nom et prénom</li>
          <li>Le nom de votre entreprise</li>
          <li>Votre adresse email professionnelle</li>
          <li>La description de la tâche ou du besoin que vous nous soumettez</li>
        </ul>
      </section>

      <section>
        <h2>3. Finalité du traitement</h2>
        <p>
          Ces données sont utilisées exclusivement pour répondre à votre demande, préparer un éventuel appel
          d&apos;audit et vous transmettre un devis. Elles ne sont ni revendues ni partagées avec des tiers à des
          fins commerciales.
        </p>
      </section>

      <section>
        <h2>4. Base légale</h2>
        <p>
          Le traitement repose sur votre consentement, exprimé par l&apos;envoi volontaire du formulaire, et sur
          notre intérêt légitime à répondre aux demandes commerciales qui nous sont adressées.
        </p>
      </section>

      <section>
        <h2>5. Durée de conservation</h2>
        <p>
          Vos données sont conservées pendant la durée nécessaire au traitement de votre demande, puis pendant{" "}
          <Todo>[durée, ex. 3 ans]</Todo> à des fins de prospection commerciale, sauf opposition de votre part.
        </p>
      </section>

      <section>
        <h2>6. Cookies</h2>
        <p>
          Ce site utilise des cookies strictement nécessaires à son fonctionnement, ainsi que des cookies de mesure
          d&apos;audience anonymisée, soumis à votre consentement via le bandeau affiché lors de votre première
          visite. Vous pouvez modifier votre choix à tout moment en effaçant les cookies de votre navigateur.
        </p>
      </section>

      <section>
        <h2>7. Vos droits</h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d&apos;un droit
          d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition concernant vos
          données personnelles. Pour exercer ces droits, vous pouvez nous écrire à <Todo>[email de contact]</Todo>. Vous
          disposez également du droit d&apos;introduire une réclamation auprès de la CNIL (
          <a href="https://www.cnil.fr" target="_blank" rel="noreferrer">
            www.cnil.fr
          </a>
          ).
        </p>
      </section>

      <section>
        <h2>8. Modifications</h2>
        <p>
          Cette politique de confidentialité peut être mise à jour à tout moment. La date de dernière mise à jour
          est indiquée en haut de cette page.
        </p>
      </section>
    </LegalPage>
  );
}

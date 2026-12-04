// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("IndicatoreConformita");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("IndicatoreConformita");
import { useState } from "react";
import { Button, Dialog, Field, useRow, type CellProps } from "../floware";

export default function IndicatoreConformita({ pageId, rowIndex, value }: CellProps) {__mk();
  const [aperto, setAperto] = useState(false);
  const riga = useRow(pageId, rowIndex);
  const colore = value === "Non conformità" ? "var(--mk-c-red)" : value === "Piena conformità" ? "var(--mk-c-green)" : "var(--mk-c-yellow)";
  return (
    <>
      <div className="flex items-center gap-2">
        <span aria-hidden="true" style={{ backgroundColor: colore, width: "0.75rem", height: "0.75rem", borderRadius: "50%", flexShrink: 0 }} />
        <span>{value}</span>
        <Button variant="link" onClick={() => (__mk(), setAperto(true))}>Motivazione</Button>
      </div>
      {aperto && (
        <Dialog title={"Verifica preliminare · " + (riga ? riga.get("Pratica") : "Pratica")} onClose={() => (__mk(), setAperto(false))} footer={<Button onClick={() => (__mk(), setAperto(false))}>Chiudi</Button>}>
          <div className="grid gap-4 text-(--mk-text)">
            <p>Supporto istruttorio, non parere legale definitivo. I dati sono inventati e non comprendono il fascicolo dell'affidamento. L'assenza di documenti determina un dubbio, non prova una violazione.</p>
            <Field label="Motivazione della pratica">{riga ? riga.get("Motivazione conformità") || "Motivazione non disponibile." : "Pratica non disponibile."} I riferimenti sono al D.Lgs. 36/2023.</Field>
            <Field label="Rotazione · articolo 49">Verificare due affidamenti consecutivi al contraente uscente nello stesso settore merceologico, categoria di opere o settore di servizi, considerando le eventuali fasce di valore legittimamente istituite. Un precedente rapporto non dimostra, da solo, una violazione.</Field>
            <Field label="Deroga motivata · articolo 49, comma 4">Per il reinvito o il riaffidamento all'uscente documentare la struttura del mercato, l'effettiva assenza di alternative e l'accurata esecuzione del precedente contratto, nonché la qualità della prestazione. La sola soddisfazione per il precedente rapporto non basta.</Field>
            <Field label="Altre ipotesi da distinguere">Verificare il comma 5 per le procedure dell'articolo 50, comma 1, lettere c), d) ed e), senza limiti al numero degli operatori da invitare, e il comma 6 per gli affidamenti diretti inferiori a 5.000 euro. Controllare valore complessivo e assenza di frazionamenti elusivi.</Field>
            <Field label="Ulteriori controlli">Esaminare decisione di contrarre e ragioni della scelta (articolo 17), procedura e soglie (articolo 50), requisiti, conflitti di interessi (articolo 16), trasparenza e tracciabilità. L'urgenza non autorizza automaticamente deroghe: per la somma urgenza verificare i presupposti dell'articolo 140.</Field>
            <Field label="Giurisprudenza recente · da verificare">Non sono state consultate fonti giurisprudenziali aggiornate. Non vengono attribuite alle pratiche sentenze o massime non verificate. Prima della validazione occorre reperire decisioni recenti pertinenti, esaminarne fatti e motivazione e registrarne estremi e applicabilità, soprattutto sulle deroghe alla rotazione.</Field>
            <Field label="Legenda">Rosso: non conformità documentata. Giallo: dubbio o documentazione insufficiente. Verde: piena conformità nel perimetro dei controlli documentati, senza valore di certificazione legale. Nessun esito viene dedotto automaticamente da singole parole negli atti.</Field>
            <p className="text-sm text-(--mk-muted)">Verificare il testo normativo applicabile alla data della procedura e sottoporre l'esito al responsabile competente. Le modifiche restano in memoria.</p>
          </div>
        </Dialog>
      )}
    </>
  );
}

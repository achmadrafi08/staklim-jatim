import { ClimatePublicationViewer } from "@/components/climate/ClimatePublicationViewer";

export default function AnalisisHujanBulananPage() {
  return (
    <>
<main className="min-h-screen bg-slate-50 pt-4 pb-12 w-full">
      <ClimatePublicationViewer 
        tableName="iklim_analisis_hujan_bulanan" 
        title="Analisis Hujan Bulanan & Dasarian" 
        description="Analisis akumulasi dan evaluasi curah hujan bulanan maupun dasarian yang terjadi pada periode sebelumnya."
      />
    </main>
</>
  );
}

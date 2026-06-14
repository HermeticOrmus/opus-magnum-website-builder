import { siteConfig } from '@/site.config'
import Reveal from '@/components/shared/Reveal'
import ClinicLayout from '@/components/archetypes/ClinicLayout'
import ProfessionalLayout from '@/components/archetypes/ProfessionalLayout'
import HospitalityLayout from '@/components/archetypes/HospitalityLayout'
import RetailLayout from '@/components/archetypes/RetailLayout'
import TradesLayout from '@/components/archetypes/TradesLayout'

// Archetype router. The active archetype is fixed at build time per generated
// site; this switch renders one of four genuinely distinct layouts.
export default function Page() {
  const skip = siteConfig.lang === 'es' ? 'Saltar al contenido' : 'Skip to main content'
  return (
    <>
      <a href="#main-content" className="skip-link">
        {skip}
      </a>
      {renderArchetype()}
      <Reveal />
    </>
  )
}

function renderArchetype() {
  switch (siteConfig.archetype) {
    case 'professional':
      return <ProfessionalLayout />
    case 'hospitality':
      return <HospitalityLayout />
    case 'retail':
      return <RetailLayout />
    case 'trades':
      return <TradesLayout />
    case 'clinic':
    default:
      return <ClinicLayout />
  }
}

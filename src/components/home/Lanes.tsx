import { approachSteps } from '../../data/site'

/*
 * The approach as an ownership diagram. The marker lane (human judgement) runs unbroken through every
 * stage; the agent lane only begins once the rules exist. The structure is a real list with a
 * definition list per stage, so it reads the same without the visual lanes.
 */
export default function Lanes() {
  return (
    <div className="lg:grid lg:grid-cols-[8.5rem_repeat(5,minmax(0,1fr))] lg:grid-rows-[auto_auto_auto]">
      {/* Lane key: visual only on wide screens; every cell below names its lane for assistive tech. */}
      <div aria-hidden="true" className="hidden lg:row-span-3 lg:grid lg:grid-rows-subgrid">
        <span />
        <span className="self-center pr-4 text-small font-semibold">My judgement</span>
        <span className="self-center pr-4 text-small font-semibold text-ink-soft">AI agents</span>
      </div>

      <ol className="space-y-12 lg:col-span-5 lg:row-span-3 lg:grid lg:grid-cols-subgrid lg:grid-rows-subgrid lg:space-y-0">
        {approachSteps.map((step, i) => (
          <li key={step.title} className="lg:row-span-3 lg:grid lg:grid-rows-subgrid">
            <h3 className="flex items-baseline gap-3 pb-5 text-[1.35rem] leading-tight lg:pr-6">
              <span className="tabular text-ink-faint" aria-hidden="true">
                {i + 1}
              </span>
              {step.title}
            </h3>
            <dl className="contents">
              <div className="bg-mark px-5 py-5 lg:py-6">
                <dt className="text-small font-semibold lg:sr-only">My judgement</dt>
                <dd className="mt-1 leading-snug lg:mt-0">{step.me}</dd>
              </div>
              <div
                className={`mt-2 px-5 py-5 lg:mx-0 lg:mt-0 lg:py-6 ${
                  step.agents ? 'border-2 border-ink bg-paper lg:-mr-[2px]' : 'border-2 border-dashed border-ink/25 text-ink-faint'
                }`}
              >
                <dt className="text-small font-semibold lg:sr-only">AI agents</dt>
                <dd className="mt-1 leading-snug lg:mt-0">{step.agents ?? 'Not delegated.'}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  )
}

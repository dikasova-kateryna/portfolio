import './ProblemSolution.css'

export type ProblemSolutionProps = {
  problemLabel: string
  problem: string
  solutionLabel: string
  solution: string
  resultLabel: string
  result: string
}

/** What a project had to solve, how it did it and what came out of it. */
export default function ProblemSolution(props: ProblemSolutionProps) {
  return (
    <div className="problem-solution">
      <div className="problem">
        <span aria-hidden="true">?</span>
        <h4>{props.problemLabel}</h4>
        <p>{props.problem}</p>
      </div>
      <div className="solution">
        <h4>{props.solutionLabel}</h4>
        <p>{props.solution}</p>
      </div>
      <div className="result">
        <h4>{props.resultLabel}</h4>
        <p>{props.result}</p>
      </div>
    </div>
  )
}

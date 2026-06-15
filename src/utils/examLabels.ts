export function getExamLetter(examNumber: number): string {
  return String.fromCharCode(64 + examNumber)
}

export function getExamTitle(examNumber: number): string {
  return `Simulazione ${getExamLetter(examNumber)}`
}

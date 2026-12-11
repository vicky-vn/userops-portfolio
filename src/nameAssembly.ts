export function matchNicknameLetters(nickname: string, firstName: string) {
  const original = Array.from(nickname)
  let matched = 0
  const slots = Array.from(firstName, (letter, index) => {
    const stays = letter === original[matched]
    if (stays) matched++
    return { letter, index, stays }
  })

  return matched === original.length ? slots : null
}

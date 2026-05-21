const noteFrequencies: Record<string, number> = {
  '0': 261.63,
  '1': 293.66,
  '2': 329.63,
  '3': 349.23,
  '4': 392,
  '5': 440,
  '6': 493.88,
  '7': 523.25,
  '8': 587.33,
  '9': 659.25
}

type WindowWithAudio = Window & typeof globalThis & {
  webkitAudioContext?: typeof AudioContext
}

export const playPianoNote = (digit: string) => {
  if (typeof window === 'undefined') {
    return
  }

  const frequency = noteFrequencies[digit]

  if (!frequency) {
    return
  }

  const audioWindow = window as WindowWithAudio
  const AudioContextConstructor = audioWindow.AudioContext ?? audioWindow.webkitAudioContext

  if (!AudioContextConstructor) {
    return
  }

  const context = new AudioContextConstructor()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const now = context.currentTime

  oscillator.type = 'triangle'
  oscillator.frequency.setValueAtTime(frequency, now)
  oscillator.connect(gain)
  gain.connect(context.destination)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.28, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
  oscillator.start(now)
  oscillator.stop(now + 0.48)
}

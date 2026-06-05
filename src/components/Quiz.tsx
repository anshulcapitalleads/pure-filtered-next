'use client';

import { useEffect } from 'react';

export function Quiz() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://timeless-projects.leadshook.io/s/js_embed'
    script.async = true
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <div
        className="quiz-container"
        style={{ textAlign: 'center' }}
        data-quiz="cKTjIEXnhp39sSiVJZjlkSzJ3utFkne10AxPggKT"
        data-version="s"
        data-offset="0"
        data-autoscroll="yes"
      />
    </div>
  )
}

export default Quiz

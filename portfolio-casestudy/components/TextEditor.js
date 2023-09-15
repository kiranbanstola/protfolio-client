// TextEditor.js

import {PortableText} from '@portabletext/react'
import {customTitleStyle} from '../schemas/post'

export default function TextEditor({value}) {
  return (
    <PortableText
      value={value}
      components={{
        block: {
          title: ({children}) => <span style={customTitleStyle}>{children}</span>,
        },
      }}
    />
  )
}

import {render} from '@testing-library/react-native'

import {type ComposerImage} from '#/state/gallery'
import {ImageAltTextDialog} from '#/view/com/composer/photos/ImageAltTextDialog'
import {type DialogControlProps} from '#/components/Dialog'

jest.mock('#/components/Dialog', () => {
  const {TextInput} = require('react-native') as typeof import('react-native')
  const Passthrough = ({children}: {children?: React.ReactNode}) => children
  return {
    Outer: Passthrough,
    Handle: () => null,
    Close: () => null,
    ScrollableInner: Passthrough,
    Input: TextInput,
  }
})
jest.mock('#/components/forms/TextField', () => {
  const {Text} = require('react-native') as typeof import('react-native')
  const Passthrough = ({children}: {children?: React.ReactNode}) => children
  return {LabelText: Text, Root: Passthrough}
})
jest.mock('#/view/com/composer/AltTextCounterWrapper', () => ({
  AltTextCounterWrapper: ({children}: {children?: React.ReactNode}) => children,
}))
jest.mock('expo-image', () => ({Image: () => null}))
jest.mock('#/alf', () => ({
  atoms: new Proxy({}, {get: () => ({})}),
  useTheme: () =>
    ({
      atoms: new Proxy({}, {get: () => ({})}),
      palette: new Proxy({}, {get: () => '#000'}),
    }) as unknown as ReturnType<typeof import('#/alf').useTheme>,
}))
jest.mock('#/components/Button', () => ({
  Button: () => null,
  ButtonText: () => null,
}))
jest.mock('#/components/Typography', () => {
  const {Text} = require('react-native') as typeof import('react-native')
  return {Text}
})
jest.mock('#/components/icons/CircleInfo', () => ({
  CircleInfo_Stroke2_Corner0_Rounded: () => null,
}))
jest.mock('@lingui/react', () => ({
  Trans: () => null,
  Plural: () => null,
  useLingui: () => ({_: (m: {message?: string}) => m.message ?? '', i18n: {}}),
}))
jest.mock('@lingui/react/macro', () => ({
  Trans: () => null,
  Plural: () => null,
}))
jest.mock('@lingui/core/macro', () => ({
  msg: (s: TemplateStringsArray) => ({message: s[0]}),
}))
jest.mock('#/env', () => ({IS_WEB: false}))

const image = {
  alt: 'initial',
  source: {path: 'file:///x.jpg', width: 10, height: 10},
} as unknown as ComposerImage

describe('ImageAltTextDialog', () => {
  it('keeps the alt text input uncontrolled so the caret is not reset', () => {
    const {getByDisplayValue} = render(
      <ImageAltTextDialog
        control={{} as unknown as DialogControlProps}
        image={image}
        onChange={() => {}}
      />,
    )
    const input = getByDisplayValue('initial')
    expect(input.props.value).toBeUndefined()
    expect(input.props.defaultValue).toBe('initial')
  })
})

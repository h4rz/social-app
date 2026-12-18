import {setupI18n} from '@lingui/core'
import {I18nProvider} from '@lingui/react'
import {fireEvent, render} from '@testing-library/react-native'

import {type ComposerImage} from '#/state/gallery'
import {type DialogControlProps} from '#/components/Dialog'
import {ImageAltTextDialog} from './ImageAltTextDialog'

jest.mock('#/env', () => ({__esModule: true, IS_WEB: false}))
jest.mock('expo-image', () => ({Image: () => null}))
jest.mock('#/alf', () => ({
  atoms: new Proxy({}, {get: () => ({})}),
  useTheme: () => ({atoms: new Proxy({}, {get: () => ({})}), palette: {}}),
}))
jest.mock('#/components/Button', () => ({
  Button: () => null,
  ButtonText: () => null,
}))
jest.mock('#/components/Typography', () => ({Text: () => null}))
jest.mock('#/components/icons/CircleInfo', () => ({
  CircleInfo_Stroke2_Corner0_Rounded: () => null,
}))
jest.mock('#/view/com/composer/AltTextCounterWrapper', () => ({
  AltTextCounterWrapper: ({children}: {children: React.ReactNode}) => children,
}))
jest.mock('#/components/forms/TextField', () => ({
  LabelText: () => null,
  Root: ({children}: {children: React.ReactNode}) => children,
}))
jest.mock('#/components/Dialog', () => ({
  Outer: ({children}: {children: React.ReactNode}) => children,
  Handle: () => null,
  Close: () => null,
  ScrollableInner: ({children}: {children: React.ReactNode}) => children,
  Input: (props: object) => {
    const RN = require('react-native') as typeof import('react-native')
    const R = require('react') as typeof import('react')
    return R.createElement(RN.TextInput, {testID: 'alt-input', ...props})
  },
}))

const i18n = setupI18n({locale: 'en', messages: {en: {}}})

const image = {
  alt: 'start',
  source: {path: 'file://a.jpg', width: 10, height: 10},
} as unknown as ComposerImage

describe('ImageAltTextDialog', () => {
  it('alt text input is uncontrolled so JS never rewrites the caret', () => {
    const {getByTestId} = render(
      <I18nProvider i18n={i18n}>
        <ImageAltTextDialog
          control={{} as DialogControlProps}
          image={image}
          onChange={jest.fn()}
        />
      </I18nProvider>,
    )
    const input = getByTestId('alt-input')
    expect(input.props.defaultValue).toBe('start')
    fireEvent.changeText(input, 'start more')
    expect(getByTestId('alt-input').props.value).toBeUndefined()
  })
})

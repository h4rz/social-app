import {setupI18n} from '@lingui/core'
import {I18nProvider} from '@lingui/react'
import {render} from '@testing-library/react-native'

import {type ComposerImage} from '#/state/gallery'
import {ImageAltTextDialog} from './ImageAltTextDialog'

function mockPass({children}: {children?: React.ReactNode}) {
  return <>{children}</>
}

jest.mock('#/env', () => ({
  __esModule: true,
  IS_ANDROID: true,
  IS_WEB: false,
  IS_NATIVE: true,
}))
jest.mock('expo-image', () => ({
  Image: (props: Record<string, unknown>) => {
    const {View} = jest.requireActual('react-native')
    return <View testID="preview-image" {...props} />
  },
}))
jest.mock('#/alf', () => ({
  atoms: new Proxy({}, {get: () => ({})}),
  useTheme: () => ({atoms: new Proxy({}, {get: () => ({})})}),
}))
jest.mock('#/components/Dialog', () => {
  return {
    Outer: mockPass,
    Handle: () => null,
    ScrollableInner: mockPass,
    Input: () => null,
    Close: mockPass,
  }
})
jest.mock('#/components/forms/TextField', () => {
  return {LabelText: mockPass, Root: mockPass}
})
jest.mock('#/components/Button', () => ({
  Button: mockPass,
  ButtonText: mockPass,
}))
jest.mock('#/components/Typography', () => ({
  Text: mockPass,
}))
jest.mock('#/components/icons/CircleInfo', () => ({
  CircleInfo_Stroke2_Corner0_Rounded: () => null,
}))
jest.mock('#/view/com/composer/AltTextCounterWrapper', () => ({
  AltTextCounterWrapper: mockPass,
}))

const image: ComposerImage = {
  alt: '',
  source: {
    id: '1',
    path: 'file:///photo-4k.jpg',
    width: 4000,
    height: 4000,
    mime: 'image/jpeg',
  },
}

describe('ImageAltTextDialog', () => {
  it('android alt text preview is not downscaled to the sheet size', () => {
    const i18n = setupI18n({locale: 'en', messages: {en: {}}})
    const {getByTestId} = render(
      <I18nProvider i18n={i18n}>
        <ImageAltTextDialog
          control={{} as never}
          image={image}
          onChange={() => {}}
        />
      </I18nProvider>,
    )
    expect(getByTestId('preview-image').props.allowDownscaling).toBe(false)
  })
})

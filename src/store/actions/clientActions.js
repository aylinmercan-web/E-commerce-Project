import api from '../../api/axiosInstance'

export const SET_USER = 'SET_USER'
export const SET_ROLES = 'SET_ROLES'
export const SET_THEME = 'SET_THEME'
export const SET_LANGUAGE = 'SET_LANGUAGE'

export const setUser = (user) => ({ type: SET_USER, payload: user })
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles })
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme })
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language })

export const fetchRoles = () => (dispatch, getState) => {
  if (getState().client.roles.length > 0) return Promise.resolve()

  return api.get('/roles').then((res) => dispatch(setRoles(res.data)))
}

export const loginUser = (credentials, rememberMe) => (dispatch) =>
  api.post('/login', credentials).then((res) => {
    const { token, ...user } = res.data
    api.defaults.headers.common.Authorization = token
    if (rememberMe) localStorage.setItem('token', token)
    dispatch(setUser(user))
    return user
  })

export const verifyToken = () => (dispatch) => {
  const token = localStorage.getItem('token')
  if (!token) return Promise.resolve()

  api.defaults.headers.common.Authorization = token

  return api
    .get('/verify')
    .then((res) => {
      const { token: newToken, ...user } = res.data
      if (newToken) {
        localStorage.setItem('token', newToken)
        api.defaults.headers.common.Authorization = newToken
      }
      dispatch(setUser(user))
    })
    .catch(() => {
      localStorage.removeItem('token')
      delete api.defaults.headers.common.Authorization
    })
}

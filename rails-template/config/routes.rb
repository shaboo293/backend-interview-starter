Rails.application.routes.draw do
  get 'ping', to: 'application#ping'
  get 'pokemon', to: 'pokemon#index'
end

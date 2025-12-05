# typed: true
# frozen_string_literal: true

class PokemonController < ApplicationController
  def index
    render json: Rails.root.join('../data/results.json').read
  end
end

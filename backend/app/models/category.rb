class Category < ApplicationRecord
  has_many :expenses, dependent: :destroy
  validates :name, presence: true, uniqueness: { case_sensitive: false }, length: {maximum: 100}
  before_validation :normalize_name

  private

  def normalize_name
    self.name = name.strip if name.present?
  end
end

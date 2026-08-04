class Expense < ApplicationRecord
  belongs_to :category

  validates :description, presence: true # check if the description is empty if yes, decline.
  validates :amount, presence: true, numericality: { greater_than: 0 } # checks if the amont is lower than 0 if yes, deline.
  validates :date, presence: true # checks if the date is missing.
  validate :date_not_greater_than_current # check if the date is greater than the current date.

  private
  def date_not_greater_than_current
    if date.present? && date > Date.today
      errors.add(:date, "cannot enter date in teh future.")
    end
  end 
end

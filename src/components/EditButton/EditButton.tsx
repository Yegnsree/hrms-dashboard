import editIcon from '../../assets/icons/edit.svg'
import './EditButton.css'

type EditButtonProps = {
  onClick: () => void
}

function EditButton({ onClick }: EditButtonProps) {
  return (
    <button
      type="button"
      className="edit-button"
      onClick={onClick}
    >
      Edit
      <img src={editIcon} alt="" />
    </button>
  )
}

export default EditButton
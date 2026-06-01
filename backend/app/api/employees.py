from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user

from app.db.dependencies import get_db

from app.models.user import User

from app.schemas.user import UserResponse

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)

# GET ALL EMPLOYEES (users with role != "admin")
@router.get("/", response_model=list[UserResponse])
async def get_employees(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    # Return all users that are NOT admins
    employees = db.query(User).filter(
        User.role != "admin"
    ).all()

    return employees


# DELETE A USER BY ID (admin only)
@router.delete("/{user_id}")
async def delete_employee(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    # Check if the requesting user is admin
    requester_role = current_user.get("role", "employee")
    if requester_role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admins can delete users"
        )

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    db.delete(user)
    db.commit()

    return {
        "message": "User deleted"
    }
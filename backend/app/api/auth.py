from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from jose import jwt, JWTError

from app.core.redis import redis_client

from app.core.dependencies import get_current_user

from app.db.dependencies import get_db

from app.models.user import User

from app.schemas.user import (
    UserRegister,
    UserLogin,
    TokenResponse
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

# REGISTER
@router.post("/register")
async def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)

    db.commit()

    return {
        "message": "User registered"
    }

# LOGIN
@router.post(
    "/login",
    response_model=TokenResponse
)
async def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    if not verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    access_token = create_access_token({
        "sub": db_user.email,
        "role": db_user.role
    })

    refresh_token = create_refresh_token({
        "sub": db_user.email,
        "role": db_user.role
    })

    
    redis_client.set(
        f"refresh:{db_user.email}",
        refresh_token,
        ex=7 * 24 * 60 * 60
    )

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer"
    }

@router.post("/refresh")
async def refresh_token(
    refresh_token: str
):

    try:

        payload = jwt.decode(
            refresh_token,
            "supersecretkey",
            algorithms=["HS256"]
        )

        email = payload.get("sub")

        # CHECK REDIS TOKEN
        stored_token = redis_client.get(
            f"refresh:{email}"
        )

        if stored_token != refresh_token:
            raise HTTPException(
                status_code=401,
                detail="Invalid refresh token"
            )

        new_access_token = create_access_token({
            "sub": email
        })

        return {
            "access_token": new_access_token
        }

    except JWTError:

        raise HTTPException(
            status_code=401,
            detail="Invalid refresh token"
        )
    

@router.post("/logout")
async def logout(
    current_user: dict = Depends(
        get_current_user
    )
):

    email = current_user.get("sub")

    redis_client.delete(
        f"refresh:{email}"
    )

    return {
        "message": "Logged out successfully"
    }
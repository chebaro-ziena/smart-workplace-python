from fastapi import APIRouter, Request
from fastapi.responses import RedirectResponse

from sqlalchemy.orm import Session
from fastapi import Depends

from app.core.oauth import oauth

from app.db.dependencies import get_db

from app.models.user import User

from app.core.constants import Roles

from app.core.security import (
    create_access_token,
    create_refresh_token
)

router = APIRouter(
    prefix="/microsoft",
    tags=["Microsoft OAuth"]
)


@router.get("/login")
async def microsoft_login(request: Request):

    redirect_uri = "http://localhost:8000/microsoft/callback"

    redirect_response = await oauth.microsoft.authorize_redirect(
        request,
        redirect_uri
    )


    return redirect_response




# @router.get("/callback")
# async def microsoft_callback(
#     request: Request,
#     db: Session = Depends(get_db)
# ):
    
#     try:

#         # 1. Get token
#         token = await oauth.microsoft.authorize_access_token(
#             request
#         )

        

#         # 2. Get user from Microsoft Graph (IMPORTANT FIX)
#         resp = await oauth.microsoft.get(
#             "https://graph.microsoft.com/v1.0/me",
#             token=token
#         )

#         user_info = await oauth.microsoft.parse_id_token(
#             request,
#             token,
#             claims_options={
#                 "iss": {
#                 "essential": False
#                 }
#             }
#         )

        

#         # 3. Extract safe fields
#         email = (
#             user_info.get("mail")
#             or user_info.get("userPrincipalName")
#         )

#         name = user_info.get("displayName")

#         if not email:
#             raise Exception("Email not found in Microsoft profile")

#         # 4. Create or get user
#         db_user = db.query(User).filter(
#             User.email == email
#         ).first()

#         if not db_user:

#             db_user = User(
#                 name=name,
#                 email=email,
#                 password="oauth_user",
#                 role="employee"
#             )

#             db.add(db_user)
#             db.commit()
#             db.refresh(db_user)

#         # 5. Create JWT
#         access_token = create_access_token({
#             "sub": db_user.email,
#             "role": db_user.role
#         })

#         refresh_token = create_refresh_token({
#             "sub": db_user.email,
#             "role": db_user.role
#         })

#         # 6. Redirect to frontend
#         return RedirectResponse(
#             url=(
#                 "http://localhost:3000/oauth-success"
#                 f"?access_token={access_token}"
#                 f"&refresh_token={refresh_token}"
#             )
#         )

#     except Exception as e:

#         print("MICROSOFT CALLBACK ERROR:", str(e))

#         return {
#             "error": str(e)
#         }
    

@router.get("/callback")
async def microsoft_callback(
    request: Request,
    db: Session = Depends(get_db)
):

    try:

        # GET ACCESS TOKEN
        token = await oauth.microsoft.authorize_access_token(
            request
        )

        access_token_microsoft = token["access_token"]

        # FETCH USER INFO MANUALLY
        resp = await oauth.microsoft.get(
            "https://graph.microsoft.com/v1.0/me",
            token=token
        )

        user_info = resp.json()

        print("USER INFO:", user_info)

        email = (
            user_info.get("mail")
            or user_info.get("userPrincipalName")
        )

        name = user_info.get("displayName")

        # FIND USER
        db_user = db.query(User).filter(
            User.email == email
        ).first()

        # CREATE USER IF NOT EXISTS
        if not db_user:

            db_user = User(
                name=name,
                email=email,
                password="oauth_user",
                role="employee"
            )

            db.add(db_user)
            db.commit()
            db.refresh(db_user)

        # CREATE JWT
        access_token = create_access_token({
            "sub": db_user.email,
            "role": db_user.role

        })

        refresh_token = create_refresh_token({
            "sub": db_user.email,
            "role": db_user.role
        })

        # REDIRECT TO FRONTEND
        return RedirectResponse(
            url=(
                "http://localhost:3000/oauth-success"
                f"?access_token={access_token}"
                f"&refresh_token={refresh_token}"
            )
        )

    except Exception as e:

        print("MICROSOFT CALLBACK ERROR:", str(e))

        return {
            "error": str(e)
        }
from authlib.integrations.starlette_client import OAuth

from dotenv import load_dotenv

import os

load_dotenv()

oauth = OAuth()

oauth.register(
    name="microsoft",

    client_id=os.getenv(
        "MICROSOFT_CLIENT_ID"
    ),

    client_secret=os.getenv(
        "MICROSOFT_CLIENT_SECRET"
    ),

    server_metadata_url=(
        "https://login.microsoftonline.com/"
        "common/v2.0/.well-known/openid-configuration"
    ),

    client_kwargs={
        "scope": "User.Read"
    },

    authorize_params={
        "prompt": "select_account"
    }
)
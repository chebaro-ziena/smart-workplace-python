from app.core.celery_app import celery

@celery.task
def generate_report():

    print("Generating daily report...")
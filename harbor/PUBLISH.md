title: Harbor: why the disk is still full after you delete an image
description: You delete the only image in a project, Harbor says the project now uses nothing, and the disk has not changed. This film follows one small image through a push, a copy, two deletes and garbage collection, and shows why. Harbor writes every push down twice, as files on the disk and as rows in a database, and a delete only ever removes the rows.
tags: harbor, container registry, docker, garbage collection, container images, devops, how harbor works

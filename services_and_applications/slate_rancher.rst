################
Slate User Guide
################

.. warning::

   Slate is migrating from Openshift to Rancher. Some functionality will change with this migration.
   If you have critical data or workloads currently running Slate, please perform any backups you
   need. 

   If you still need to reference the old Slate docs, they are still available in the old `URL <>`__
   or by navigating to Services and Applications -> Legacy Services -> Slate from the sidebar.




.. _slate_rancher_overview:


********
Overview
********


Slate provides a container orchestration service for running user-managed
persistent application services that do not fit into a batch job. It supports all containerized services with
Kubernetes. The *Slate* service today consists two user facing Kubernetes clusters in different security enclaves - **Marble** and **Onyx**. 

The web interface for Marble is accessible at `https://console.apps.slate-mod.ccs.ornl.gov/ <https://console.apps.slate-mod.ccs.ornl.gov/dashboard/c/c-9tccq/explorer>`__ (see :ref:`navigating-to-rancher-dashboard` if you have difficulty accessing that page).

Marble Cluster
--------------

Marble is in the Moderate Security Enclave and has access to Frontier and Orion (Lustre). 

Marble is a heterogeneus cluster of 30 nodes with 10 Gigabit ethernet connectivity. Marble
has a node pool of GPU nodes with 3x NVIDIA V100 each, a node pool with Infiniband connectivity
to Frontier and Lustre access, and a node pool of standard compute nodes.


Onyx Cluster
------------

Onyx is in the Open Security Enclave and has access to Wolf2 (GPFS).

Onyx is a heterogeneus cluster of 15 nodes with 10 Gigabit ethernet connectivity. 


What is Kubernetes?
===================
Kubernetes is an open-source system for automating deployment, scaling, and
management of containerized applications. It provides a rich API and workload
primitives that allows users to manage the application deployments of long
running services such as web servers and databases.

`<https://kubernetes.io/>`__

What is Rancher?
================

Rancher provides the management interface and a web UI to access and manage your workloads on Slate.
The Rancher dashboard is accessible from `https://console.apps.slate-mod.ccs.ornl.gov/dashboard/home <https://console.apps.slate-mod.ccs.ornl.gov/dashboard/home>`__.

***************
Getting Started
***************

This section will describe the project allocation process for Slate. This is
applicable to both the Onyx and Marble OLCF OpenShift clusters.

In addition, we will go over the process to log into Onyx and Marble, and how
namespaces work within the OpenShift context.

Requesting A Slate Project Allocation
=====================================

Please fill out the `Slate Request Form
<https://www.olcf.ornl.gov/for-users/documents-forms/slate-request/>`)__ in order
to use Slate resources. This must be done in order to proceed.

If you have any question please contact `User Assistance
<https://www.olcf.ornl.gov/for-users/>`__, via a **Help Ticket Submission** or
by emailing **help@olcf.ornl.gov**.

| **Required information:**
| - Existing OLCF Project ID
| - Project PI
| - Enclave (i.e. Open or Moderate Enclave - Onyx or Marble respectively)
|   **NOTE:** Frontier is in Moderate
| - Description (i.e., How you will use Slate)
| - Resource Request (i.e., CPU/Memory/Storage requirements - Default is
|   8CPU/16GB/50GB respectively)


Slate Namespaces
----------------

Slate Namespaces map directly to OLCF Project ID's. Once your Slate request is approved, you should
be able to navigate to the Rancher dashboard 
Internet Access
===============

The Lux Kubernetes nodes don't have internet access by default.
You may either include your data as part of your container, or set the following environment variables in your container.


.. code-block::

    export all_proxy=socks://proxy.ccs.ornl.gov:3128/
    export ftp_proxy=ftp://proxy.ccs.ornl.gov:3128/
    export http_proxy=http://proxy.ccs.ornl.gov:3128/
    export https_proxy=http://proxy.ccs.ornl.gov:3128/
    export no_proxy='localhost,127.0.0.0/8,*.ccs.ornl.gov'

The following is a configuration you can copy and paste into your definition file:

.. code-block:: yaml

    containers: # These apply to pod specs
        env:
        - name: all_proxy
          value: "socks://proxy.ccs.ornl.gov:3128/"
        - name: ftp_proxy
          value: "ftp://proxy.ccs.ornl.gov:3128/"
        - name: http_proxy
          value: "http://proxy.ccs.ornl.gov:3128/"
        - name: https_proxy
          value: "http://proxy.ccs.ornl.gov:3128/"
        - name: no_proxy
          value: 'localhost,127.0.0.0/8,*.ccs.ornl.gov'


.. _navigating-to-rancher-dashboard:

Navigating to the Rancher Dashboard
===================================

Slate uses Rancher for administration and management. Users can view and manage their
workloads through Rancher.

Currently Rancher access is not available through the public internet. You need to route your
browser traffic through home.ccs.ornl.gov using a SOCKS5 proxy. 

Setting up SOCKS5 proxy on your terminal
----------------------------------------

* Open your terminal (or Powershell if you're on Windows) and type ``ssh -N your_username@home.ccs.ornl.gov -D 127.0.0.1:10000`` and enter your PASSCODE when prompted.
* This doesn't actually open a command prompt you can type in so it looks like it is hung. But it is maintaining an open connection so leave this terminal alone.


Setting up your browser
-----------------------

* Install `Foxyproxy <https://chromewebstore.google.com/detail/foxyproxy/gcknhkkoolaabfmlnjonogaaifnjlfnp?pli=1>`__ extension for your browser.
* Open the browser extension pop up, click on Options
* In the big settings window that opens, click on ``Proxies`` tab
* Click ``Add`` to add a new proxy
* Add ``lux`` as Title, select ``SOCKS5`` from the Type dropdown, enter ``localhost`` or
  ``127.0.0.1`` for Hostname, and ``10000`` for Port. 
* Click on the '+' symbol next to 'Proxy by Patterns' and enter a new pattern
  ``*://console.apps.slate-mod.ccs.ornl.gov/``. This is to ensure that the proxy is used
  automatically when accessing Rancher.

  * If there already exists a pattern like ``*://*.com`` you can delete that as you only want
    Rancher access to use the proxy, and not every website you navigate to on the browser.

* Click Save

Accessing the dashboard
-----------------------

After all the above is set up 

* Open a new tab
* From the Foxyproxy browser extension pop up, select ``Proxy by Pattern``
* Navigate to ``console.apps.slate-mod.ccs.ornl.gov/dashboard/home`` on the browser


.. note::

   If you shutdown your computer or close your terminal, you will need to set it up again
   to reactivate the proxy so you can navigate to Rancher on your browser again.





Using kubectl
=============

`kubectl` is a command line tool you can use to interact with Slate, allowing you to start, monitor,
and manage your workloads.

Setting up the kubectl commandline tool
---------------------------------------

.. warning::

   Due to network restrictions, you should install and use kubectl from ``home.ccs.ornl.gov``. SSH to
   that system first before continuing the below steps.


* Follow the steps from `kubectl docs <https://kubernetes.io/docs/tasks/tools/#kubectl>`__ that is most appropriate to install kubectl on your laptop or workstation.
* Then navigate to the `Rancher dashboard <https://console.apps.slate-mod.ccs.ornl.gov/dashboard/home>`__ (remember to open the dashboard as described in :ref:`navigating-to-rancher-dashboard`), and click on 'marble' from the clusters list.
* On the Rancher dashboard, click on the button in the top navbar that says 'Copy KubeConfig to Clipboard'. This copies the
  configuration into your clipboard.
* On your laptop or workstation, create a file named `~/.kube/config` and paste the contents into
  the file.

You should now be able to use ``kubectl`` to perform operations on Kubernetes on Lux.

.. note::

   The KubeConfig credentials expires every 24 hours and ``kubectl`` commands will start to error
   out. You will need to do the above steps again
   after a 24 hour period.

``kubectl`` overview
--------------------

Below you will find a subset of the key ``kubectl`` commands and a description of their function.

This section is not exhaustive, and if you find yourself looking for more information you can refer to the `kubectl reference docs <https://kubernetes.io/docs/reference/kubectl/generated/>`__ for a more exhaustive list.

.. list-table::
    :widths: 20 30 20
    :header-rows: 1

    * - Command
      - Explanation
      - Docs link
    * - ``kubectl apply``
      - "Applies" the resource, which can be a creation or update function.
      - `apply docs <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_apply/>`__
    * - ``kubectl get``
      -
        | Fetches basic information on one or more resources.
        | Output can be modified with ``--output`` to many formats, including ``json`` and ``yaml``.
      - `get docs <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/>`__
    * - ``kubectl describe``
      - More detailed information than ``kubectl get``; query should be more specific in the form of ``<resource_type> <resource>``.
      - `describe docs <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_describe/>`__
    * - ``kubectl exec``
      -
        | Executes commands within a given resource.
        | Can be used with e.g. ``<job/name> -it -- sh`` to get an interactive shell.
      - `exec docs <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_exec/>`__
    * - ``kubectl delete``
      - Deletes a resource. This can be used to cancel running tasks.
      - `delete docs <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_delete/>`__


Below you can find a list of flags that can be useful for day-to-day operations

.. list-table::
    :widths: 30 70
    :header-rows: 1

    * - Flag
      - Explanation
    * - ``-n``, ``--namespace``
      - Namespace specification. Useful when multiple namespaces can be searched.
    * - ``--kubeconfig``
      - Specify path to custom kubeconfig. Useful if you use ``kubectl`` for multiple clusters.




Some Kubernetes Basics
======================

Kubernetes is an open-source workload manager primarily used for automating deployment, scaling, and management of containerized applications.
It provides a rich API and workload primitives that allows users to manage the application deployments of long running services such as web servers and databases.

This documentation will focus on using the ``kubectl`` command line tool for creating and
manipulating resources on Kubernetes. The Rancher dashboard can also be used to do the same things,
but here we will use it mainly for viewing the status of resources and some limited interactions.

Workloads are defined as YAML file(s)
The most basic form of workload is a ``pod``.

Setting the default namespace
-----------------------------

You can set the default namespace for the operations you want to run with ``kubectl``
with

.. code-block:: bash

   kubectl config set-context --current --namespace=<your namespace>

Without this, you will need to pass a ``--namespace <your namespace>`` flag to any commands you run.

.. note::

   You may need to do the above every time you set up new KubeConfig credentials in ``~/.kube/config``

.. _lux-pods:

Pods
----

A pod is the most basic and fundamental workload in Kubernetes, and consists of one or more containers.
See an example below:

.. code-block:: yaml

    apiVersion: v1
    kind: Pod
    metadata:
      namespace: <namespace>
      name: hello-pod
      labels:
        app: hello-pod
    spec:
      containers:
        - image: rancher/hello-world
          name: hello-pod
          ports:
            - containerPort: 80
      restartPolicy: Never


Save the above in a file named ``pod.yaml``. Create this pod with ``kubectl apply -f pod.yaml``. You
can view the status of the pod by running ``kubectl get pods``.

You can open a shell into the container in the running pod with:

.. code-block::

   kubectl exec -it hello-pod -- /bin/sh

Details about the user running in your container in your Pod
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

By default the user running inside the container in your Pod is your project's automation user
``<project id>_auser`` e.g. ``stf007_auser``. It is also just the uid, there is no name for the user within the
running container. so if you open a shell with ``kubectl exec`` and execute the ``id`` command, you
will see just the uid and gids associated. 


You can change the uid running within the container by setting the ``.securityContext.runAsUser`` key in your container spec. 
See below for a modified version of the Pod example.


.. code-block:: yaml

    apiVersion: v1
    kind: Pod
    metadata:
      namespace: <namespace>
      name: hello-pod
      labels:
        app: hello-pod
    spec:
      containers:
        - image: rancher/hello-world
          name: hello-pod
          securityContext: # set securityContext in your container spec
            runAsUser: 999 # this can be a value between 800-9000.
          ports:
            - containerPort: 80
      restartPolicy: Never

The uid in ``runAsUser`` can be a value between 800-9000. This is useful if an application (like
Postgres for example) by default expects to run as a specific uid in the container. You **CANNOT**
run as root within the container.


Deployment
----------

A deployment is a simple and common representation of managing multiple replicated :ref:`lux-pods`.
Deployments facilitate easy scaling of pods to adjust to load.

See an example below:

.. code-block:: yaml

    apiVersion: apps/v1
    kind: Deployment
    metadata:
      namespace: <namespace>
      name: recreate-example
    spec:
      replicas: 2
      selector:
        matchLabels:
          deployment: recreate-example
      strategy:
        # We set the type of strategy to Recreate, which means that it will be scaled down prior to being scaled up
        type: Recreate
      template:
        metadata:
          labels:
            deployment: recreate-example
        spec:
          containers:
          - image: rancher/hello-world
            name: deployment-example


Run ``kubectl apply -f deployment.yaml`` to create the Deployment.

An explanation:

* ``replicas`` - the number of replicas Pods
* ``selector`` - the selector to determine which Pods are managed by the Deployment and underlying `ReplicaSet <https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/>`__.
* ``template`` - the Pod specification/definition. This must include the label specified by the ``selector`` under ``metadata.labels``.

Services
--------

Services allow your :ref:`lux-pods` to communicate with one-another.

The below example will create a Service listening on port 9376 pointing to our Pod above:

.. code-block:: yaml

    apiVersion: v1
    kind: Service
    metadata:
      namespace: <namespace>
      name: hello-service
      labels:
        app: hello-pod
    spec:
      selector:
        app: hello-pod
      ports:
        - protocol: TCP
          port: 8080
          targetPort: 80

You can then connect to the Pod from another pod by using

.. code-block:: bash

    curl hello-service:8080

You can also create a service that refers to a Deployment

.. code-block:: yaml

    apiVersion: v1
    kind: Service
    metadata:
      namespace: <namespace>
      name: hello-service
      labels:
        deployment: recreate-example
    spec:
      selector:
        deployment: recreate-example
      ports:
        - protocol: TCP
          port: 8080
          targetPort: 80

Run ``kubectl apply -f service.yaml`` to create the service.

Jobs
----

Jobs allow you to create and run a one off task or set of tasks that will run to completion and exit. if it exits It still
starts and runs a Pod underneath, with some additional facilities to control the number of
concurrent pods and number of successful completions expected. A Pod will be restarted on failure to try
again (up to a limit you can specify). Successful completions don't count against the limit.

.. note::

    Jobs are important because this is the only way Lux GPUs can be used on Kubernetes. Support for GPUs
    on other Workloads like Pods and Deployments is still in the works.

As a simple example, lets create a Job that runs an `echo "hello world"` 7 times.

.. code-block:: yaml

   apiVersion: batch/v1
   kind: Job
   metadata:
     name: hello-job
     labels:
       app: hello-job
   spec:
     completions: 7 # The job completes when it records 7 successful completions
     parallelism: 3 # this allows up to 3 pods to run in parallel at a time
     template: # this is the template for the Pod that will be run by the Job
       spec:
         containers:
           - image: rancher/hello-world
             name: hello-job
             command: ["/bin/bash"]
             args: ["-c", "echo hello world; sleep 10"]
         restartPolicy: Never


Port Forwarding (To View Your Application's Output)
---------------------------------------------------

If you wish to view the output of your application you deployed on your browser, you can do so by
port forwarding to the port set up by the Service with the ``kubectl port-forward`` command.

.. code-block:: sh

   # Format: kubectl port-forward <object type>/<object name> <local port>:<remote port>
   kubectl port-forward service/hello-service 8080:8080

   # you can also port forward directly to the pod or deployment. The remote port will be 80 since that is
   # where the web app is being served for rancher/hello-world
   kubectl port-forward pod/hello-pod 8080:80


You can now open your browser and navigate to ``localhost:8080`` to see the webpage being served by
Pod behind the Service.
